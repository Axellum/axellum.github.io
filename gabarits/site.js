/* Aux fils des idées : progression de lecture, sommaire qui suit la lecture, agrandissement des images, bouton
   « Copier » des exemples de code. Sans bibliothèque ; rien n'apparaît en fondu : tout est là dès le chargement. */
(() => {
	const d = document, h = d.documentElement;
	h.classList.add("js");
	const liens = [...d.querySelectorAll(".sommaire a, .sommaire-mobile a")];
	const titres = [...new Set(liens.map(a => a.hash))].map(x => d.getElementById(x.slice(1))).filter(Boolean);
	const pastille = d.querySelector(".sommaire-bouton span");
	let actif = null, attente = false;
	const maj = () => {
		attente = false;
		const max = h.scrollHeight - innerHeight;
		h.style.setProperty("--p", max > 0 ? Math.min(scrollY / max, 1) : 0);
		h.classList.toggle("defile", scrollY > 240);
		let courant = null;
		for (const t of titres) if (t.getBoundingClientRect().top < innerHeight * 0.32) courant = t;
		if (courant !== actif) {
			actif = courant;
			for (const a of liens) a.classList.toggle("actif", !!courant && a.hash === "#" + courant.id);
			if (pastille) pastille.textContent = courant ? courant.textContent : pastille.dataset.vide;
		}
	};
	if (pastille) pastille.dataset.vide = pastille.textContent;
	addEventListener("scroll", () => { if (!attente) { attente = true; requestAnimationFrame(maj); } }, { passive: true });
	addEventListener("resize", maj);
	maj();
	d.getElementById("sommaire-mobile")?.addEventListener("click", e => e.target.closest("a") && e.currentTarget.hidePopover());
	const fr = h.lang === "fr";
	d.querySelectorAll(".code").forEach(bloc => {
		const b = d.createElement("button"), code = bloc.querySelector("code");
		const dire = (oui, non) => { b.textContent = fr ? oui : non; setTimeout(() => b.textContent = fr ? "Copier" : "Copy", 2500); };
		b.type = "button";
		b.textContent = fr ? "Copier" : "Copy";
		// Copie refusée (page sans le focus, navigateur ancien) : le code reste sélectionné, prêt pour Ctrl+C
		b.addEventListener("click", () => (navigator.clipboard ? navigator.clipboard.writeText(code.textContent) : Promise.reject())
			.then(() => dire("Copié", "Copied"), () => { getSelection().selectAllChildren(code); dire("Sélectionné", "Selected"); }));
		bloc.firstChild.append(b);
	});
	const loupe = d.createElement("dialog");
	loupe.className = "loupe";
	loupe.innerHTML = '<img alt="">';
	loupe.setAttribute("aria-label", fr ? "Image agrandie" : "Enlarged image");
	loupe.addEventListener("click", () => loupe.close());
	d.body.append(loupe);
	d.querySelectorAll("main figure img").forEach(img => {
		if (img.closest(".diaporama, .scene")) return;
		img.classList.add("agrandir");
		const ouvrir = () => {
			const grande = loupe.firstChild;
			grande.src = img.currentSrc || img.src;
			grande.alt = img.alt;
			loupe.showModal();
		};
		img.addEventListener("click", ouvrir);
		// Au clavier aussi, sauf dans une carte : son image double le lien de la carte.
		if (img.closest(".carte")) return;
		img.tabIndex = 0;
		img.setAttribute("role", "button");
		img.setAttribute("aria-label", (fr ? "Agrandir : " : "Enlarge: ") + img.alt);
		img.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ouvrir(); } });
	});
})();
