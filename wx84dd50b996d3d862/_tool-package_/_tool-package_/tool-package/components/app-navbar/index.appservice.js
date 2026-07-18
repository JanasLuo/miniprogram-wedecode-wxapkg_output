$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./tool-package/components/app-navbar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/app-navbar/index.wxml'] = [$gwx10_XC_0, './tool-package/components/app-navbar/index.wxml'];else __wxAppCode__['tool-package/components/app-navbar/index.wxml'] = $gwx10_XC_0( './tool-package/components/app-navbar/index.wxml' );
	;__wxRoute = "tool-package/components/app-navbar/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/app-navbar/index.js";define("tool-package/components/app-navbar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=(t=require("../../../utils/util.js"))&&t.__esModule?t:{default:t};var a=null,n=null;function i(t,e){t=t.split("."),e=e.split(".");for(var a=Math.max(t.length,e.length);t.length<a;)t.push("0");for(;e.length<a;)e.push("0");for(var n=0;n<a;n++){var i=parseInt(t[n]),o=parseInt(e[n]);if(i>o)return 1;if(i<o)return-1}return 0}Component({properties:{zIndex:{type:Number,value:200},setSpace:{type:Boolean,value:!0,observer:function(t,e){this.data.__compLoaded&&this.initBlockInfo()}}},data:{__compLoaded:!1,statusBarHeight:0,menuHeight:0,menuStyle:"",navBarStyle:"",titleBarStyle:""},lifetimes:{attached:function(){this.data.__compLoaded=!0,this.initBlockInfo()}},methods:{backClick:function(){1!==getCurrentPages().length?wx.navigateBack():wx.reLaunch({url:"/pages/home/index"})},initBlockInfo:function(){var t=a=a||getApp().globalData.systemInfo||wx.getSystemInfoSync(),o=t.windowWidth,r=t.statusBarHeight,h=this.data,s=h.zIndex,u=h.setSpace;n||(n=e.default.getScreenInfo());var l=40,p=[];p.push(a.model.toLowerCase().indexOf("window")>=0),p.push(a.platform.toLowerCase().indexOf("window")>=0),p.includes(!0)&&i(a.version,"3.0.0")>=0&&(n.top>8&&(n.top=8),n.left=n.right);var c=[];c.push(a.model.toLowerCase().indexOf("mac")>=0),c.push(a.platform.toLowerCase().indexOf("mac")>=0),c.includes(!0)&&i(a.version,"7.0.0")<0&&(n.top>8&&(n.top=8),n.left=n.right);try{l=n.height+2*(n.top-r)}catch(t){}var d,g;d=o-n.right,g=2*(o-n.right)+n.width;var f=[];u&&f.push("height: ".concat(r+l,"px;"));var v=[];v.push("height: ".concat(r+l,"px;")),v.push("z-index: ".concat(s,";"));var m=[];m.push("height: ".concat(l,"px;")),m.push("padding-left: ".concat(d,"px;")),m.push("padding-right: ".concat(g,"px;"));var x=[];x.push("width: ".concat(n.width/2,"px;")),x.push("height: ".concat(n.height,"px;"));var w=x.join(" "),y=v.join(" "),B=m.join(" ");this.setData({menuStyle:w,titleBarStyle:B,statusBarHeight:r,navBarFixedStyle:y,menuHeight:n.height,navBoxStyle:f.join(" ")})}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/app-navbar/index.js'});require("tool-package/components/app-navbar/index.js");