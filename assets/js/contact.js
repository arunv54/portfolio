(() => {
	const form = document.getElementById('portfolio-contact-form');

	form.addEventListener('submit', (event) => {
		event.preventDefault();

		const fields = new FormData(form);
		const name = fields.get('name').trim();
		const role = fields.get('role').trim();
		const company = fields.get('company').trim();
		const email = fields.get('email').trim();
		const message = fields.get('message').trim();
		const subject = fields.get('subject').trim();

		const body = [
			`Name: ${name}`,
			`Role: ${role}`,
			`Company: ${company}`,
			...(email ? [`Contact email: ${email}`] : []),
			'',
			message.replace(/\r\n|\r|\n/g, '\r\n')
		].join('\r\n');

		window.location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	});
})();
