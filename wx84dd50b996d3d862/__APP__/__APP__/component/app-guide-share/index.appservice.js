$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isFixed']],[1,'fixed'],[1,'']]])
Z([[2,'?:'],[[7],[3,'isFixed']],[[7],[3,'boxStyle']],[1,'']])
Z([[2,'=='],[[7],[3,'orientation']],[1,'top']])
Z([[2,'=='],[[7],[3,'orientation']],[1,'bottom']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./component/app-guide-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var tKC=_v()
_(r,tKC)
if(_oz(z,0,e,s,gg)){tKC.wxVkey=1
var eLC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,3,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,4,e,s,gg)){oNC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
_(tKC,eLC)
}
tKC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-guide-share/index.wxml'] = [$gwx_XC_15, './component/app-guide-share/index.wxml'];else __wxAppCode__['component/app-guide-share/index.wxml'] = $gwx_XC_15( './component/app-guide-share/index.wxml' );
	;__wxRoute = "component/app-guide-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-guide-share/index.js";define("component/app-guide-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray"),t={show:null,hidden:null};Component({properties:{text:{value:"分享给好友一起看吧",type:String},orientation:{value:"top",type:String},isFixed:{value:!1,type:Boolean}},data:{show:!1,boxStyle:"",moveX:0},lifetimes:{attached:function(e){this.data.isFixed&&this.setBoxFixed(),this.setCompShowRule()},detached:function(e){t.show&&clearTimeout(t.show),t.hidden&&clearTimeout(t.hidden)}},methods:{hiddenGuigeShare:function(){this.setData({show:!1})},setBoxFixed:function(){try{var e=wx.getSystemInfoSync().statusBarHeight,t=wx.getMenuButtonBoundingClientRect(),i=t.top,o=t.height,n=t.width,a=t.right-t.left-n/2,s="".concat(e+(o+2*(i-e)));this.setData({boxStyle:"top:".concat(s,"px;right:").concat(a,"px;")})}catch(e){console.error("error",e)}},setCompShowRule:function(){var i=this;t.show=setTimeout((function(){i.setData({show:!0},(function(){var t=wx.getSystemInfoSync().windowWidth,o=wx.createSelectorQuery().in(i);o.select(".share__middle").boundingClientRect(),o.exec((function(o){var n=e(o,1)[0];n&&n.right>t&&i.setData({moveX:t-n.right-10})}))})),t.hidden=setTimeout((function(){i.setData({show:!1}),clearTimeout(t.hidden)}),1e4),clearTimeout(t.show)}),5e3)}}});
},{isPage:false,isComponent:true,currentFile:'component/app-guide-share/index.js'});require("component/app-guide-share/index.js");