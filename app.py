import os
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS # Required to allow frontend JS to talk to this API

# --- CONFIGURATION ---
# Base directory for the app and audio files
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, 'audio_uploads')
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'ogg'} # Audio formats

app = Flask(__name__)
CORS(app) # Enable CORS for frontend communication

# Create the upload directory if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Update this connection string with your details from Part 1
# format: 'mysql+pymysql://user:password@host/db_name'
#app.config['SQLALCHEMY_DATABASE_URI'] = \
#    'mysql+pymysql://data_collector_user:your_app_password@localhost/call_center_data_db'
#app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
DB_URI = os.environ.get('DATABASE_URI', 
    'mysql+pymysql://data_collector_user:your_app_password@db/call_center_data_db')

app.config['SQLALCHEMY_DATABASE_URI'] = DB_URI
db = SQLAlchemy(app)

# --- UTILITY FUNCTIONS ---

def allowed_file(filename):
    """Checks if the file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# --- MOCK AUTH (Replace with JWT or similar for production) ---
# For this example, we will simulate authentication by checking the username
# against the DB for every private route.

def get_user_from_request():
    """Extracts username from headers (simplified token replacement)"""
    # In a real app, this would decode a JWT or check a session/cookie
    username = request.headers.get('X-Username')
    user = User.query.filter_by(username=username).first()
    return user

def admin_required(f):
    """Decorator to restrict access to admins only."""
    def wrapper(*args, **kwargs):
        user = get_user_from_request()
        if not user or user.role != 'admin':
            return jsonify({"msg": "Admin access required"}), 403
        return f(*args, **kwargs)
    wrapper.__name__ = f.__name__
    return wrapper

# --- DATABASE MODELS (SQLAlchemy) ---

class User(db.Model):
    __tablename__ = 'users'
    user_id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.Enum('admin', 'regular'), nullable=False, default='regular')
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

class AudioRecord(db.Model):
    __tablename__ = 'audio_records'
    record_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    audio_file_path = db.Column(db.String(255), nullable=False)
    bangla_transcript = db.Column(db.Text, nullable=False)
    upload_timestamp = db.Column(db.DateTime, default=db.func.current_timestamp())
    status = db.Column(db.Enum('pass', 'fail'), nullable=False, default='pass')
    admin_checked_by = db.Column(db.Integer, db.ForeignKey('users.user_id'))
    fail_reason = db.Column(db.String(255))
    
    user = db.relationship('User', foreign_keys=[user_id], backref='records')
    admin_checker = db.relationship('User', foreign_keys=[admin_checked_by])

# --- AUTHENTICATION ROUTES ---

@app.route('/api/auth/hash_password', methods=['POST'])
def hash_password_route():
    """Utility endpoint to generate password hashes for manual DB creation."""
    password = request.json.get('password')
    if not password:
        return jsonify({"error": "Password required"}), 400
    
    hashed_pw = generate_password_hash(password)
    return jsonify({"password_hash": hashed_pw}), 200

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()
    
    if user and check_password_hash(user.password_hash, password):
        # Successful login
        return jsonify({
            "msg": "Login Successful", 
            "username": user.username,
            "role": user.role,
            "user_id": user.user_id 
        }), 200
    
    return jsonify({"msg": "Invalid credentials"}), 401

# --- REGULAR USER ROUTES ---

@app.route('/api/user/upload', methods=['POST'])
def upload_data():
    user = get_user_from_request()
    if not user:
        return jsonify({"msg": "Unauthorized"}), 401
    
    audio_file = request.files.get('audio_data')
    transcript = request.form.get('bangla_transcript')

    if not audio_file or not transcript:
        return jsonify({"error": "Missing audio file or transcript"}), 400

    if not allowed_file(audio_file.filename):
        return jsonify({"error": "Invalid file type. Must be wav, mp3, or ogg."}), 400

    # 1. Save the audio file securely
    try:
        # Create a unique filename (e.g., using record_id, or UUID)
        # For simplicity, we'll use a unique name here and save the path
        filename = f"{user.user_id}_{os.urandom(8).hex()}_{audio_file.filename}"
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        audio_file.save(file_path)

        # 2. Create DB record
        new_record = AudioRecord(
            user_id=user.user_id,
            audio_file_path=filename, # Store relative filename
            bangla_transcript=transcript,
            status='pass' # Default to pass
        )
        db.session.add(new_record)
        db.session.commit()

        return jsonify({"msg": "Upload successful", "record_id": new_record.record_id}), 201
    
    except Exception as e:
        app.logger.error(f"Upload failed: {e}")
        return jsonify({"error": "Server error during file save or database commit."}), 500

@app.route('/api/user/stats', methods=['GET'])
def user_stats():
    user = get_user_from_request()
    if not user:
        return jsonify({"msg": "Unauthorized"}), 401
    
    # Calculate statistics using database functions
    total_count = AudioRecord.query.filter_by(user_id=user.user_id).count()
    pass_count = AudioRecord.query.filter_by(user_id=user.user_id, status='pass').count()
    fail_count = total_count - pass_count

    return jsonify({
        "username": user.username,
        "total_uploaded": total_count,
        "pass_count": pass_count,
        "fail_count": fail_count
    }), 200

# --- ADMIN ROUTES ---

@app.route('/api/admin/records', methods=['GET'])
@admin_required
def get_all_records():
    # Admin is retrieved by the decorator
    
    records = db.session.query(
        AudioRecord.record_id,
        User.username,
        AudioRecord.bangla_transcript,
        AudioRecord.status,
        AudioRecord.upload_timestamp
    ).join(User, AudioRecord.user_id == User.user_id).all()

    # Convert results to a list of dictionaries for JSON
    results = [{
        "record_id": r.record_id,
        "uploader_name": r.username,
        "transcript_snippet": r.bangla_transcript[:50] + "...", # Snippet for view
        "status": r.status,
        "upload_time": r.upload_timestamp.isoformat()
    } for r in records]

    return jsonify(results), 200

@app.route('/api/admin/check/<int:record_id>', methods=['POST'])
@admin_required
def review_record(record_id):
    admin = get_user_from_request()
    data = request.get_json()
    new_status = data.get('status') # Should be 'pass' or 'fail'
    fail_reason = data.get('fail_reason', None)

    record = AudioRecord.query.get(record_id)
    if not record:
        return jsonify({"msg": "Record not found"}), 404

    if new_status not in ['pass', 'fail']:
        return jsonify({"error": "Invalid status value"}), 400

    # Manually fail the data
    record.status = new_status
    record.admin_checked_by = admin.user_id
    record.fail_reason = fail_reason

    db.session.commit()
    return jsonify({"msg": f"Record {record_id} status updated to {new_status}"}), 200


if __name__ == '__main__':
    # Initialize the database and create tables if they don't exist
    with app.app_context():
        # NOTE: If you are using Flask-SQLAlchemy, this will create tables based on models
        # But since you created tables manually, this is for safety/migrations
        # You may comment this out if using manual DB setup only:
        # db.create_all() 
        pass 
        
    print(f"File upload directory is: {UPLOAD_FOLDER}")
    app.run(debug=True,host='0.0.0.0', port=5000)
