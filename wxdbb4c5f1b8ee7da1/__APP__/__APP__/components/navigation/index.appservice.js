$gwx_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_17 || [];
function gz$gwx_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'fixed-navigtaion navigtaion-class '],[[2,'&&'],[[7],[3,'hide']],[1,'hide']],[3,' '],[[2,'&&'],[[7],[3,'isIphone']],[1,'ios']],[3,' '],[[2,'&&'],[[7],[3,'showBackImage']],[1,'show-back']],[3,' '],[[2,'&&'],[[7],[3,'navBgImage']],[1,'nav-bg-image']],[3,' '],[[2,'&&'],[[7],[3,'navBgImgColor']],[1,'nav-linear-color']]])
Z([a,[3,'padding-top: '],[[7],[3,'navigtaionHeight']],[3,'px; background-color:'],[[7],[3,'navBgColor']],[3,';'],[[7],[3,'customStyle']]])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z(z[2])
Z([[2,'&&'],[[7],[3,'isVisual']],[[7],[3,'visualConfig']]])
Z([[6],[[7],[3,'visualConfig']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_17=true;
var x=['./components/navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_17_1()
var oDL=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cEL=_v()
_(oDL,cEL)
if(_oz(z,2,e,s,gg)){cEL.wxVkey=1
var lGL=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,5,e,s,gg)){aHL.wxVkey=1
}
aHL.wxXCkey=1
_(cEL,lGL)
}
var oFL=_v()
_(oDL,oFL)
if(_oz(z,6,e,s,gg)){oFL.wxVkey=1
var tIL=_v()
_(oFL,tIL)
if(_oz(z,7,e,s,gg)){tIL.wxVkey=1
}
tIL.wxXCkey=1
}
else{oFL.wxVkey=2
}
cEL.wxXCkey=1
oFL.wxXCkey=1
_(r,oDL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/navigation/index.wxml'] = [$gwx_XC_17, './components/navigation/index.wxml'];else __wxAppCode__['components/navigation/index.wxml'] = $gwx_XC_17( './components/navigation/index.wxml' );
	;__wxRoute = "components/navigation/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/navigation/index.js";define("components/navigation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({externalClasses:["custom-navigtaion-class"],properties:{navigationText:{type:String,value:""},customBtns:Array,beforeBackHooks:null,customBack:null,showBackImage:Boolean,navBgImgColor:Boolean,navBgColor:{type:String,value:""},navBgImage:Boolean,customStyle:String,navigationTextStyle:{type:String,value:""},backImageStyle:{type:String,value:""},visualConfig:null,isVisual:Boolean},attached:function(){var t=e.systemInfoSync();this.setData({showBackImage:getCurrentPages().length>1||this.data.showBackImage,navigtaionFontSize:t.fontSizeSetting,navigtaionHeight:t.statusBarHeight,isIphone:e.isIphone})},methods:{back:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,o){try{var i=t[r](o),c=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(c).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(c)}("next")}))}}(regeneratorRuntime.mark((function n(){var a,r,o,i;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!t.clicked){n.next=2;break}return n.abrupt("return");case 2:if(a=t.data,r=a.beforeBackHooks,!(o=a.customBack)||"function"!=typeof o){n.next=9;break}return t.clicked=!0,n.next=7,o();case 7:return t.clicked=!1,n.abrupt("return");case 9:if(i=getCurrentPages().length>1?-1:"/pages/movie/index",!r||"function"!=typeof r){n.next=22;break}return t.clicked=!0,n.prev=12,n.next=15,r();case 15:n.next=19;break;case 17:n.prev=17,n.t0=n.catch(12);case 19:e.goto(i),n.next=23;break;case 22:e.goto(i);case 23:t.clicked=!1;case 24:case"end":return n.stop()}}),n,t,[[12,17]])})))()},customBtnClicked:function(e){var t=e.currentTarget.dataset.index,n=this.data.customBtns;if(n&&n[t]){var a=n[t].itemClicked;a&&a(e)}},setNavigationHide:function(e){this.setData({hide:e})}}})}();
},{isPage:false,isComponent:true,currentFile:'components/navigation/index.js'});require("components/navigation/index.js");