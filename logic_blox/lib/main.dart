import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_mobile_ads/google_mobile_ads.dart';
import 'package:logic_blox/providers/game_provider.dart';
import 'package:logic_blox/services/ad_service.dart';
import 'package:logic_blox/services/sync_service.dart';
import 'package:logic_blox/screens/leaderboard_screen.dart';
import 'package:provider/provider.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';
import 'dart:convert';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize AdMob
  await AdService().init();

  // Force landscape mode
  SystemChrome.setPreferredOrientations([
    DeviceOrientation.landscapeLeft,
    DeviceOrientation.landscapeRight,
  ]);

  // Fullscreen immersive mode
  SystemChrome.setEnabledSystemUIMode(SystemUiMode.immersiveSticky);

  runApp(
    MultiProvider(
      providers: [ChangeNotifierProvider(create: (_) => GameProvider())],
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Logic Blox',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF00F2FF)),
        useMaterial3: true,
        scaffoldBackgroundColor: Colors.black,
      ),
      home: const GameScreen(),
    );
  }
}

class GameScreen extends StatefulWidget {
  const GameScreen({super.key});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  late final WebViewController _controller;
  bool _isLoading = true;
  BannerAd? _bannerAd;

  @override
  void initState() {
    super.initState();
    _initWebView();
    _loadBannerAd();
  }

  void _initWebView() {
    late final PlatformWebViewControllerCreationParams params;
    if (WebViewPlatform.instance is AndroidWebViewPlatform) {
      params = AndroidWebViewControllerCreationParams();
    } else {
      params = const PlatformWebViewControllerCreationParams();
    }

    _controller = WebViewController.fromPlatformCreationParams(params);

    _controller
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(Colors.black)
      ..setNavigationDelegate(
        NavigationDelegate(
          onPageFinished: (_) => setState(() => _isLoading = false),
        ),
      )
      ..addJavaScriptChannel(
        'AppBridge',
        onMessageReceived: (message) async {
          final game = Provider.of<GameProvider>(context, listen: false);
          try {
            final data = jsonDecode(message.message);
            final type = data['type'];

            if (type == 'LEVEL_COMPLETE') {
              await game.completeLevel(data['level'], data['moves']);
              SyncService().syncPendingData();
              _showToast('Level ${data['level']} Saved!');
            } else if (type == 'LEVEL_FAIL') {
              game.onLevelFail(data['level']);
            }
          } catch (e) {
            debugPrint('Bridge Error: $e');
          }
        },
      )
      ..loadFlutterAsset('assets/game/index.html');

    if (_controller.platform is AndroidWebViewController) {
      AndroidWebViewController.enableDebugging(true);
    }
  }

  void _loadBannerAd() {
    _bannerAd = BannerAd(
      size: AdSize.banner,
      adUnitId: AdService.bannerAdUnitId,
      listener: BannerAdListener(
        onAdFailedToLoad: (ad, error) {
          ad.dispose();
          debugPrint('BannerAd failed: $error');
        },
      ),
      request: const AdRequest(),
    )..load();
  }

  void _showToast(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg),
        backgroundColor: const Color(0xFF00F2FF).withOpacity(0.8),
        duration: const Duration(seconds: 1),
      ),
    );
  }

  void _skipLevel() {
    AdService().showRewardedAd(
      onUserEarnedReward: () {
        // Tell JS to advance to next level
        _controller.runJavaScript('window.game.nextLevel()');
        Provider.of<GameProvider>(context, listen: false).resetFails();
        _showToast('Level Skipped!');
      },
      onAdFailedToLoad: () {
        _showToast('Ads unavailable, but skipping anyway!');
        _controller.runJavaScript('window.game.nextLevel()');
      },
    );
  }

  @override
  void dispose() {
    _bannerAd?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            // 1. The Game Area
            Expanded(
              child: Stack(
                children: [
                  WebViewWidget(controller: _controller),

                  // Loading Screen
                  if (_isLoading)
                    const Center(
                      child: CircularProgressIndicator(
                        color: Color(0xFF00F2FF),
                      ),
                    ),

                  // 3. Leaderboard Button
                  Positioned(
                    top: 20,
                    left: 20,
                    child: IconButton(
                      icon: const Icon(
                        Icons.leaderboard,
                        color: Color(0xFF00F2FF),
                        size: 32,
                      ),
                      onPressed: () => Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (context) => const LeaderboardScreen(),
                        ),
                      ),
                    ),
                  ),

                  // "Skip Level" Opt-in Button (Flashy Reward Hook)
                  Consumer<GameProvider>(
                    builder: (context, game, child) {
                      if (!game.showAdButton) return const SizedBox.shrink();
                      return Positioned(
                        top: 20,
                        right: 20,
                        child: ElevatedButton.icon(
                          onPressed: _skipLevel,
                          icon: const Icon(Icons.movie, color: Colors.white),
                          label: const Text(
                            'SKIP LEVEL',
                            style: TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: Colors.orange.withOpacity(0.8),
                            elevation: 8,
                          ),
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),

            // 2. Banner Ad Bar
            if (_bannerAd != null)
              SizedBox(
                width: _bannerAd!.size.width.toDouble(),
                height: _bannerAd!.size.height.toDouble(),
                child: AdWidget(ad: _bannerAd!),
              ),
          ],
        ),
      ),
    );
  }
}
