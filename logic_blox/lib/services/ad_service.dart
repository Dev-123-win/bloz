import 'dart:io';
import 'package:flutter/foundation.dart';
import 'package:google_mobile_ads/google_mobile_ads.dart';

class AdService {
  static final AdService _instance = AdService._internal();
  factory AdService() => _instance;
  AdService._internal();

  // Test Ad Unit IDs (Google Official)
  static String get bannerAdUnitId {
    if (kDebugMode) {
      return Platform.isAndroid
          ? 'ca-app-pub-3940256099942544/6300978111'
          : 'ca-app-pub-3940256099942544/2934735716';
    }
    // TODO: Replace with Real ID for production
    return 'ca-app-pub-3940256099942544/6300978111';
  }

  static String get rewardedAdUnitId {
    if (kDebugMode) {
      return Platform.isAndroid
          ? 'ca-app-pub-3940256099942544/5224354917'
          : 'ca-app-pub-3940256099942544/1712485313';
    }
    // TODO: Replace with Real ID for production
    return 'ca-app-pub-3940256099942544/5224354917';
  }

  Future<void> init() async {
    await MobileAds.instance.initialize();
  }

  // Rewarded Ad helper
  void showRewardedAd({
    required Function onUserEarnedReward,
    Function? onAdFailedToLoad,
  }) {
    RewardedAd.load(
      adUnitId: rewardedAdUnitId,
      request: const AdRequest(),
      rewardedAdLoadCallback: RewardedAdLoadCallback(
        onAdLoaded: (ad) {
          ad.fullScreenContentCallback = FullScreenContentCallback(
            onAdDismissedFullScreenContent: (ad) {
              ad.dispose();
            },
            onAdFailedToShowFullScreenContent: (ad, error) {
              ad.dispose();
            },
          );
          ad.show(onUserEarnedReward: (ad, reward) => onUserEarnedReward());
        },
        onAdFailedToLoad: (error) {
          print('RewardedAd failed to load: $error');
          if (onAdFailedToLoad != null) onAdFailedToLoad();
        },
      ),
    );
  }
}
