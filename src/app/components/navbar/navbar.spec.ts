import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar'; // Cambiado de Navbar a NavbarComponent

describe('NavbarComponent', () => { // Cambiado
  let component: NavbarComponent; // Cambiado
  let fixture: ComponentFixture<NavbarComponent>; // Cambiado

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent] // Cambiado
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarComponent); // Cambiado
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});