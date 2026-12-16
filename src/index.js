var teams = [
  {
    group: "Gr.1",
    members: "Adela, Nicolae, Viorel",
    name: "Demo 1",
    url: "https://github.com/nmatei/teams-networking/tree/g1"
  },
  {
    group: "Gr.2",
    members: "Darius, Nicolae, Flaviu",
    name: "Demo",
    url: "https://github.com/nmatei/teams-networking/tree/g2"
  }
];

function createTable() {
  const tableTpl = `
    <table border="1">
        <thead>
            <tr>
                <th>Group</th>
                <th>Members</th>
                <th>Project Name</th>
                <th>Project URL</th>
            </tr>
        </thead>
        <tbody>
        </tbody>
    </table>
  `;
  document.body.innerHTML = tableTpl;
}

function inputData() {
  console.table(teams);

  const r = teams.map(team => {
    const row = `<tr>
      <td>${team.group}</td>
      <td>${team.members}</td>
      <td>${team.name}</td>
      <td>${team.url}</td>
    </tr>`;
    return row;
  });
  console.info(r);

  document.querySelector("tbody").innerHTML = r.join("");
}

createTable();
inputData();
