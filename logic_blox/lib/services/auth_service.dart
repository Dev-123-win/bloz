import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:uuid/uuid.dart';
import 'package:logic_blox/services/api_service.dart';

class AuthService {
  static const _storage = FlutterSecureStorage();
  static const _keyUserId = 'device_user_id';
  static const _keyToken = 'session_token';
  final _api = ApiService();

  // Get or Create User ID
  Future<String> getUserId() async {
    String? userId = await _storage.read(key: _keyUserId);

    if (userId == null) {
      // First time launch: Generate new ID
      userId = const Uuid().v4();
      await _storage.write(key: _keyUserId, value: userId);

      // Register with Cloudflare backend
      final token = await _api.registerUser(userId);
      if (token != null) {
        await saveSessionToken(token);
      }
    }

    return userId;
  }

  Future<String?> getSessionToken() async {
    return await _storage.read(key: _keyToken);
  }

  Future<void> saveSessionToken(String token) async {
    await _storage.write(key: _keyToken, value: token);
  }
}
