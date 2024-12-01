const fs = require('fs');

const convertSnakeToPascal = (str) => {
	return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
};

const processFile = (filePath) => {
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const modifiedContent = fileContent.replaceAll(/([a-z]+)_([a-z]+)/g, (match, part1, part2) => {
		return `${part1}${part2.charAt(0).toUpperCase()}${part2.slice(1)}`;
	});
	fs.writeFileSync(filePath, modifiedContent);
};

const inputFilePath = process.argv[2]; // путь к сгенерированному файлу
processFile(inputFilePath);

console.log(`File ${inputFilePath} processed successfully!`);
