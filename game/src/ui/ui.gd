class_name UI
extends RefCounted
## Small kit for the game's look: navy glass panels, gold accents, Poppins type.

static func box(bg: Color, radius: int = 16, border: Color = Color(0, 0, 0, 0), bw: int = 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.set_corner_radius_all(radius)
	s.border_color = border
	s.set_border_width_all(bw)
	s.anti_aliasing = true
	s.content_margin_left = 18
	s.content_margin_right = 18
	s.content_margin_top = 10
	s.content_margin_bottom = 10
	return s


static func glass(alpha: float = 0.78, radius: int = 18) -> StyleBoxFlat:
	var s := box(Color(Game.NAVY_DARK, alpha), radius, Color(1, 1, 1, 0.09), 1)
	s.shadow_color = Color(0, 0, 0, 0.35)
	s.shadow_size = 10
	return s


static func label(text: String, size: int = 22, col: Color = Color.WHITE, bold: bool = true) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", Game.font_bold if bold else Game.font_med)
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", col)
	return l


## kind: "gold" (main action), "navy", "ghost", "pill"
static func button(text: String, kind: String = "navy", size: int = 24) -> Button:
	var b := Button.new()
	b.text = text
	b.focus_mode = Control.FOCUS_NONE
	b.add_theme_font_override("font", Game.font_bold)
	b.add_theme_font_size_override("font_size", size)
	var normal: StyleBoxFlat
	var pressed: StyleBoxFlat
	var fc := Color.WHITE
	match kind:
		"gold":
			normal = box(Game.GOLD, 16)
			pressed = box(Game.GOLD_MID, 16)
			fc = Game.NAVY
			normal.shadow_color = Color(0, 0, 0, 0.4)
			normal.shadow_size = 8
			normal.shadow_offset = Vector2(0, 3)
		"ghost":
			normal = box(Color(1, 1, 1, 0.06), 14, Color(1, 1, 1, 0.16), 1)
			pressed = box(Color(1, 1, 1, 0.16), 14, Game.GOLD, 2)
		"on":
			normal = box(Color(Game.GOLD, 0.2), 14, Game.GOLD, 2)
			pressed = box(Color(Game.GOLD, 0.3), 14, Game.GOLD, 2)
			fc = Game.GOLD
		_:
			normal = box(Color(Game.NAVY_MID, 0.92), 14, Color(1, 1, 1, 0.12), 1)
			pressed = box(Game.NAVY_LIGHT, 14, Game.GOLD, 2)
	b.add_theme_stylebox_override("normal", normal)
	b.add_theme_stylebox_override("hover", normal)
	b.add_theme_stylebox_override("pressed", pressed)
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_stylebox_override("disabled", box(Color(1, 1, 1, 0.04), 14))
	for c in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
		b.add_theme_color_override(c, fc)
	b.add_theme_color_override("font_disabled_color", Color(1, 1, 1, 0.3))
	return b


static func panel(style: StyleBox = null) -> PanelContainer:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", style if style else glass())
	return p


static func vbox(sep: int = 10) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", sep)
	return v


static func hbox(sep: int = 10) -> HBoxContainer:
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", sep)
	return h


static func gold_rule(w: float = 60.0) -> ColorRect:
	var r := ColorRect.new()
	r.color = Game.GOLD
	r.custom_minimum_size = Vector2(w, 3)
	return r


## The Glyde-X logo on its off-white plate (the navy logo is only ever shown on a light background).
static func logo_plate(height: float = 64.0) -> Control:
	var p := PanelContainer.new()
	var sb := box(Game.OFFWHITE, int(height * 0.22))
	sb.content_margin_left = height * 0.28
	sb.content_margin_right = height * 0.28
	sb.content_margin_top = height * 0.14
	sb.content_margin_bottom = height * 0.14
	p.add_theme_stylebox_override("panel", sb)
	var t := TextureRect.new()
	t.texture = load("res://assets/ui/logo_navy.png")
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	t.custom_minimum_size = Vector2(height * 0.72 * 2.65, height * 0.72)
	p.add_child(t)
	return p


static func safe_margins(ctrl: Control) -> Vector4:
	# left, top, right, bottom padding in UI units for notches and rounded corners
	var vp := ctrl.get_viewport_rect().size
	var win := Vector2(DisplayServer.window_get_size())
	var safe := DisplayServer.get_display_safe_area()
	if win.x <= 0.0 or safe.size.x <= 0:
		return Vector4(12, 8, 12, 8)
	var k := vp.x / win.x
	var l := maxf(safe.position.x * k, 0.0) + 12.0
	var r := maxf((win.x - safe.end.x) * k, 0.0) + 12.0
	var t := maxf(safe.position.y * k, 0.0) + 8.0
	var b := maxf((win.y - safe.end.y) * k, 0.0) + 8.0
	return Vector4(minf(l, 90.0), minf(t, 40.0), minf(r, 90.0), minf(b, 40.0))
