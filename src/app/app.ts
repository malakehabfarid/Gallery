import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  images: string[] = [
    "image_1.jpg",
    "image_2.jpg",
    "image_3.jpg",
    "image_4.jpg",
    "image_5.jpg",
    "image_6.jpg",
    "image_7.jpg",
    "image_8.jpg",
    "image_9.jpg",
    "image_10.jpg",
    "image_11.jpg",
    "image_12.jpg",
  ];
  popup!: HTMLElement;
  popupImgEle!: HTMLImageElement;
  currentImgIndex: number = 0;

  openPopup(popupEle: HTMLElement, popupImg: HTMLImageElement, currentImg: HTMLImageElement){
    this.popup = popupEle;
    this.popupImgEle = popupImg;
    this.currentImgIndex = Number(currentImg.getAttribute('data-index'));
    
    popupEle.classList.add("active");
    setTimeout(function (){
      popupEle.classList.add("show");
    },100);
    this.updateImg(currentImg.src);
  }

  closePopup(){
    this.popup?.classList.remove("show");
    setTimeout(() => {
      this.popup?.classList.remove("active");
    },10);
  }

  stop(e: Event){
    e.stopPropagation();
  }

  updateImg(src: string){
    this.popupImgEle.src = src;
  }

  getNextImg(){
    let imgIndex = (++this.currentImgIndex) % (this.images.length),
        newImgIndex = this.images[imgIndex],
        newImgSrc = `assets/images/${newImgIndex}`;
    this.popupImgEle.src = newImgSrc;
    this.changeImgIndicator(imgIndex);
  }

  getPrevImg(){
    let imgIndex = ((--this.currentImgIndex) + (this.images.length)) % (this.images.length),
        newImgIndex = this.images[imgIndex],
        newImgSrc = `assets/images/${newImgIndex}`;
    this.popupImgEle.src = newImgSrc;
    this.changeImgIndicator(imgIndex);
  }

  changeImgIndicator(index: number){
    this.currentImgIndex = index;
    let newSrc = this.images[this.currentImgIndex];
    this.updateImg(`assets/images/${newSrc}`);
  }
}
