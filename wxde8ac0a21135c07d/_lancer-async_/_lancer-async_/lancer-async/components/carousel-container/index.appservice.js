$gwx14_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_9 || [];
function gz$gwx14_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchend'])
Z([3,'touchstart'])
Z([3,'container'])
Z([[7],[3,'left']])
Z([3,'true'])
Z(z[4])
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_9=true;
var x=['./lancer-async/components/carousel-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_9_1()
var t7B=_mz(z,'scroll-view',['bind:touchend',0,'bind:touchstart',1,'class',1,'scrollLeft',2,'scrollWithAnimation',3,'scrollX',4],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('base-component')
_rz(z,cDC,'tree',8,xAC,o0B,gg)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,6,b9B,e,s,gg,e8B,'item','index','index')
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/carousel-container/index.wxml'] = [$gwx14_XC_9, './lancer-async/components/carousel-container/index.wxml'];else __wxAppCode__['lancer-async/components/carousel-container/index.wxml'] = $gwx14_XC_9( './lancer-async/components/carousel-container/index.wxml' );
	;__wxRoute = "lancer-async/components/carousel-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/carousel-container/index.js";define("lancer-async/components/carousel-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),e=null;Component({properties:{spotStyle:{type:Object,observer:function(t){var e=t.currentColor,r=t.preColor,n=t.borderColor;this.setData({activeDotStyle:"background: ".concat(e,";border: 1rpx solid ").concat(n,";"),defaultDotStyle:"background: ".concat(r,";border: 1rpx solid ").concat(n,";")})}},tree:Array,lancer:Object},data:{elements:[],left:0,current:0,total:0,activeDotStyle:"",defaultDotStyle:""},detached:function(){clearInterval(e),e=null},ready:function(){var e=this,r=(this.properties.tree||[]).map((function(t){var e=(t||{}).slots,r=(e&&e[0]||{}).children;return{children:void 0===r?[]:r}}));this.setData({elements:r,total:r.length}),t.createSelectorQuery().in(this).select(".container").boundingClientRect((function(t){e.containerWidth=t.width,e.setTimer()})).exec()},methods:{setTimer:function(){var t=this;e&&(clearInterval(e),e=null);var r=0,n=this.data.total;e=setInterval((function(){r===n&&(r=0),t.setData({left:t.containerWidth*r,current:r}),r++}),3e3)},touchstart:function(){clearInterval(e),e=null},touchend:function(){this.setTimer()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/carousel-container/index.js'});require("lancer-async/components/carousel-container/index.js");