$gwx_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_75 || [];
function gz$gwx_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'content']])
Z([3,'handleItemClick'])
Z([3,'icon-item custom-class'])
Z([[2,'&&'],[[6],[[7],[3,'content']],[3,'rightTopTitle']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_75=true;
var x=['./pages/show/components/circle-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_75_1()
var lEFB=_v()
_(r,lEFB)
if(_oz(z,0,e,s,gg)){lEFB.wxVkey=1
var aFFB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var tGFB=_v()
_(aFFB,tGFB)
if(_oz(z,3,e,s,gg)){tGFB.wxVkey=1
}
tGFB.wxXCkey=1
_(lEFB,aFFB)
}
lEFB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/circle-bubble/index.wxml'] = [$gwx_XC_75, './pages/show/components/circle-bubble/index.wxml'];else __wxAppCode__['pages/show/components/circle-bubble/index.wxml'] = $gwx_XC_75( './pages/show/components/circle-bubble/index.wxml' );
	;__wxRoute = "pages/show/components/circle-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/circle-bubble/index.js";define("pages/show/components/circle-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({externalClasses:["custom-class","custom-text-class"],properties:{content:{type:Object,value:null,observer:function(t){this.initSwiper()}}},data:{currentIndex:0,list:[],swiperRefHeight:0,swiperStyle:"",itemStyle:""},attached:function(){},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({currentIndex:e})},initSwiper:function(){var t=this.data.content.rightTopTitle&&this.data.content.rightTopTitle.split("↓").filter((function(t){return""!==t}));this.setData({list:t})},handleItemClick:function(){this.triggerEvent("itemClick",this.data.content)},doNothing:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/circle-bubble/index.js'});require("pages/show/components/circle-bubble/index.js");