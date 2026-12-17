import SwiftUI
import WebKit
import Capacitor

// Written by the updater (the iOS workflow copies it over Capacitor's own).
class GameViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        guard let web = webView else { return }
        web.isMultipleTouchEnabled = true
        let scroll = web.scrollView
        scroll.isScrollEnabled = false
        scroll.bounces = false
        scroll.delaysContentTouches = false
        scroll.canCancelContentTouches = false
        scroll.pinchGestureRecognizer?.isEnabled = false
        scroll.panGestureRecognizer.isEnabled = false
        scroll.minimumZoomScale = 1
        scroll.maximumZoomScale = 1
        scroll.contentInsetAdjustmentBehavior = .never
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        GameViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

// SwiftUI asks its own view, not the one inside, whether the edges are the game's.
struct GameGlass: ViewModifier {
    func body(content: Content) -> some View {
        content.statusBarHidden(true).defersSystemGestures(on: .all).persistentSystemOverlays(.hidden)
    }
}
