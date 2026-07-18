$gwx_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
function gz$gwx_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'classes']],[3,'tabs']])
Z([3,'_tic'])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'zIndex']])
Z([a,[[6],[[7],[3,'classes']],[3,'wrap']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'line']],[[7],[3,'border']]],[1,'t-hairline--top-bottom'],[1,'']]])
Z([3,'nav-left'])
Z([3,'_p'])
Z([[6],[[7],[3,'classes']],[3,'scroll']])
Z([[8],'scroll',[[8],'en',[1,'onTabNavScroll']]])
Z([[7],[3,'scrollLeft']])
Z([1,true])
Z([[7],[3,'scrollable']])
Z([[2,'?:'],[[7],[3,'color']],[[2,'+'],[1,'border-color: '],[[7],[3,'color']]],[1,'']])
Z([[6],[[7],[3,'classes']],[3,'nav']])
Z([3,'querydom'])
Z([[2,'==='],[[7],[3,'type']],[1,'line']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'tabs']])
Z(z[17])
Z(z[7])
Z([a,[1,'t-tab'],z[5][2],[[7],[3,'tabClass']],z[5][2],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[[7],[3,'activeClass']],[1,'']],z[5][2],[[2,'?:'],[[2,'!'],[[7],[3,'ellipsis']]],[1,'t-tab--complete'],[1,'']]])
Z([[7],[3,'index']])
Z([[8],'tap',[[9],[[8],'en',[1,'onTap']],[[8],'et',[1,'stop']]]])
Z([[7],[3,'tabStyle']])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'info']],[1,null]],[[6],[[7],[3,'item']],[3,'dot']]])
Z(z[1])
Z([[6],[[7],[3,'item']],[3,'dot']])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'nav-right'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([3,'t-tabs__content'])
Z([[9],[[9],[[9],[[8],'touchstart',[[8],'en',[1,'onTouchStart']]],[[8],'touchmove',[[8],'en',[1,'onTouchMove']]]],[[8],'touchend',[[8],'en',[1,'onTouchEnd']]]],[[8],'touchcancel',[[8],'en',[1,'onTouchEnd']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./@y-open/vt/dist/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var oHC=_mz(z,'a',['bind:_init',1,'disabled',1,'offsetTop',2,'zIndex',3],[],e,s,gg)
var lIC=_n('view')
_rz(z,lIC,'class',5,e,s,gg)
var aJC=_n('slot')
_rz(z,aJC,'name',6,e,s,gg)
_(lIC,aJC)
var tKC=_mz(z,'scroll-view',['bind:scroll',7,'class',1,'data-t',2,'scrollLeft',3,'scrollWithAnimation',4,'scrollX',5,'style',6],[],e,s,gg)
var eLC=_mz(z,'view',['class',14,'data-ref',1],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,16,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_mz(z,'view',['catch:tap',21,'class',1,'data-index',2,'data-t',3,'style',4],[],fQC,oPC,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,26,fQC,oPC,gg)){cUC.wxVkey=1
var oVC=_mz(z,'b',['bind:_init',27,'dot',1,'info',2],[],fQC,oPC,gg)
_(cUC,oVC)
}
cUC.wxXCkey=1
cUC.wxXCkey=3
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=4
_2z(z,19,xOC,e,s,gg,oNC,'item','index','index')
bMC.wxXCkey=1
_(tKC,eLC)
_(lIC,tKC)
var lWC=_n('slot')
_rz(z,lWC,'name',30,e,s,gg)
_(lIC,lWC)
_(oHC,lIC)
_(cGC,oHC)
var aXC=_mz(z,'view',['bind:touchcancel',31,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4,'data-t',5],[],e,s,gg)
var tYC=_n('slot')
_(aXC,tYC)
_(cGC,aXC)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y-open/vt/dist/tabs/index.wxml'] = [$gwx_XC_14, './@y-open/vt/dist/tabs/index.wxml'];else __wxAppCode__['@y-open/vt/dist/tabs/index.wxml'] = $gwx_XC_14( './@y-open/vt/dist/tabs/index.wxml' );
	;__wxRoute = "@y-open/vt/dist/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y-open/vt/dist/tabs/index.js";define("@y-open/vt/dist/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("66Bv",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"66Bv":function(t,e,i){i.r(e);var s=i("Fcif"),r=i("m6kV"),a=i("BZkp"),n=i("wSeO"),l=i("1pB4"),o=i("Zqpg"),h=Object(r.a)("t-tabs"),d={name:"t-tabs",mixins:[Object(o.a)({relation:Object(n.a)("tab",function(){this.updateTabs()}),externalClasses:["custom-class","scroll-class","nav-class","tab-active-class","line-class","tab-class","wrap-class"]})],props:{color:String,sticky:Boolean,animated:Boolean,swipeable:Boolean,lineWidth:{type:[String,Number],default:-1},lineHeight:{type:[String,Number],default:-1},titleActiveColor:String,titleInactiveColor:String,active:{type:[String,Number],default:0},type:{type:String,default:"line"},border:{type:Boolean,default:!0},ellipsis:{type:Boolean,default:!0},duration:{type:Number,default:.3},zIndex:{type:Number,default:1},swipeThreshold:{type:Number,default:4},offsetTop:{type:Number,default:0},lazyRender:{type:Boolean,default:!0},tabStyle:{type:String}},data:()=>({tabs:[],lineStyle:"",scrollLeft:0,scrollable:!1,currentIndex:0,container:null}),computed:{classes(){return{tabs:this.customClass+" "+h([this.type]),scroll:this.scrollClass+" "+h("scroll",[this.type]),nav:this.navClass+" "+h("nav",[this.type]),wrap:this.wrapClass+" "+h("wrap",{scrollable:this.scrollable}),track:h("track",[{animated:this.animated}])}},activeClass(){return"t-tab--active "+this.tabActiveClass},trackStyle(){return this.animated?["transform: translate3d("+-100*this.currentIndex+"%, 0, 0)","-webkit-transition-duration: "+this.duration+"s","transition-duration: "+this.duration+"s"].join(";"):""}},watch:{color(){this.resize(1)},lineWidth(){this.resize(2)},lineHeight(){this.resize(3)},type(){this.resize(4)},active(){this.updateTabs()},currentIndex(){this.updateTabItems()}},mounted(){setTimeout(()=>{this.resize(!0),this.scrollIntoView(),this.updateContainer()},1e3/30)},methods:{updateContainer(){},updateTabs(){this.tabs=this.children.map((t,e)=>({title:t.title,dot:t.dot,info:t.info,titleStyle:this.buildTitleStyle(e,t)})),this.scrollable=this.children.length>this.swipeThreshold||!this.ellipsis,this.setCurrentIndexByName(Object(l.b)(this.active)?this.active:this.getCurrentName())},updateTabItems(){this.tabs=this.tabs.map((t,e)=>Object(s.a)({},t,{titleStyle:this.buildTitleStyle(e,t)}))},buildTitleStyle(t,e){var{titleStyle:i}=e,{titleActiveColor:s,titleInactiveColor:r}=this;if(!s&&!r)return i;var a=this.currentIndex===t?s||"":r||"";return"string"!=typeof i?"color: "+a:i+";color: "+a},trigger(t,e){var{currentIndex:i}=this,s=e||this.children[i];Object(l.b)(s)&&this.$emit(t,{index:s.index,name:s.getComputedName(),title:s.title})},onTap(t){var e=+t.currentTarget.dataset.index,i=this.children[e];i.disabled?this.trigger("disabled",i):(this.setCurrentIndex(e),setTimeout(()=>{this.trigger("click")}))},setCurrentIndexByName(t){var{children:e=[]}=this,i=e.filter(e=>e.getComputedName()===t);i.length&&this.setCurrentIndex(i[0].index)},setCurrentIndex(t){var{children:e=[]}=this;if(!(!Object(l.b)(t)||t>=e.length||t<0)&&(e.forEach(e=>{var i=e.index===t;e.updateRender(i)}),t!==this.currentIndex)){var i=null!==this.currentIndex;this.currentIndex=t,setTimeout(()=>{this.resize(5),this.scrollIntoView(),this.trigger("input"),i&&this.trigger("change")},1e3/30)}},getCurrentName(){var t=this.children[this.currentIndex];if(t)return t.getComputedName(this)},resize(t){var e,i=this;if("line"===this.type){var{color:s,duration:r,currentIndex:n,lineWidth:l,lineHeight:o}=this;Object(a.d)(this,".t-tab",null==(e=this.$refs.querydom)?void 0:e.$el).then(function(e){void 0===e&&(e=[]);var h=e[n];if(null!=h){var d=-1!==l?l:40,c=-1!==o?"height: "+Object(a.b)(o)+"; border-radius: "+Object(a.b)(o)+";":"",u=e.slice(0,n).reduce((t,e)=>t+e.width,0);u+=(h.width-d)/2;var b=t?"":"transition-duration: "+r+"s; -webkit-transition-duration: "+r+"s;";i.lineStyle="\n            "+c+"\n            width: "+Object(a.b)(d)+";\n            background: "+s+";\n            -webkit-transform: translateX("+u+"px);\n            transform: translateX("+u+"px);\n            "+b+"\n          "}})}},scrollIntoView(){var{currentIndex:t,scrollable:e}=this;e&&Promise.all([Object(a.d)(this,".t-tab"),Object(a.f)(this,".t-tabs__nav")]).then(e=>{var[i,s]=e,r=i[t],a=i.slice(0,t).reduce((t,e)=>t+e.width,0);this.scrollLeft=a-(s.width-r.width)/2})},onTabNavScroll(t){this.$emit("nav-scroll",t)},onTouchScroll(t){this.$emit("scroll",t)},onTouchStart(t){this.swipeable&&this.touchStart(t)},onTouchMove(t){this.swipeable&&this.touchMove(t)},onTouchEnd(){if(this.swipeable){var{tabs:t,currentIndex:e}=this,{direction:i,deltaX:s,offsetX:r}=this;"horizontal"===i&&r>=50&&(s>0&&0!==e?this.setCurrentIndex(e-1):s<0&&e!==t.length-1&&this.setCurrentIndex(e+1))}}},ud:!0},c=i("9ZMt");e.default=c.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'@y-open/vt/dist/tabs/index.js'});require("@y-open/vt/dist/tabs/index.js");