import type { Project } from "../types/project.type";

import file_manager from '../assets/imgs/file_manager.png';
import library_manager from '../assets/imgs/library_manager.png';
import charts3dimg from '../assets/imgs/chart3dimg.png';

const projects: Project[] = [
    {
        title: 'Gestor de archivos',
        description: 'Gestor de archivos integral, se puede instalar en un servidor privado para mantener documentos sensibles centralizados y privados.',
        img: file_manager,
        link: 'file_manager/info',
        show_link: false,
        git_hub_link: 'https://github.com/JuanAn6/file_manager',
        git_hub_link_show: true,
        stack: ['Laravel', 'React'],
        working: true,
    },
    {
        title: 'Gestor de biblioteca',
        description: 'Una pequeña aplicación para poder gestionar los préstamos de libros, los libros dentro de la biblioteca y portal de usuario para solicitar o devolver los libros.',
        img: library_manager,
        link: 'library_manager/info',
        show_link: false,
        git_hub_link: 'https://github.com/JuanAn6/library_manager',
        git_hub_link_show: true,
        stack: ['Java', 'Angular'],
        working: true,
    },
    {
        title: 'Charts 3d',
        description: 'Una pequeña librería para crear gráficos 3D interactivos que se pueden rotar y ver desde cualquier ángulo.',
        img: charts3dimg,
        link: 'charts-3d/info',
        show_link: false,
        git_hub_link: 'https://github.com/JuanAn6/charts3d',
        git_hub_link_show: true,
        stack: ['TypeScript'],
        working: true,
    },
];

export default projects;
