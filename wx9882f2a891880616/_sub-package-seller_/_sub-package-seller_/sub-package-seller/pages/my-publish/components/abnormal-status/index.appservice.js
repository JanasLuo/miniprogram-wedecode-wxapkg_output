$gwx2_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_11 || [];
function gz$gwx2_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'abnormal-wrap'])
Z([1,240])
Z([3,'aspectFit'])
Z([[7],[3,'image']])
Z(z[1])
Z([[7],[3,'title']])
Z([[7],[3,'subtitle']])
Z([[7],[3,'buttonText']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_11=true;
var x=['./sub-package-seller/pages/my-publish/components/abnormal-status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_11_1()
var fCC=_n('view')
_rz(z,fCC,'class',0,e,s,gg)
var cGC=_mz(z,'fish-image',['height',1,'mode',1,'src',2,'width',3],[],e,s,gg)
_(fCC,cGC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,5,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,6,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,7,e,s,gg)){oFC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/my-publish/components/abnormal-status/index.wxml'] = [$gwx2_XC_11, './sub-package-seller/pages/my-publish/components/abnormal-status/index.wxml'];else __wxAppCode__['sub-package-seller/pages/my-publish/components/abnormal-status/index.wxml'] = $gwx2_XC_11( './sub-package-seller/pages/my-publish/components/abnormal-status/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/my-publish/components/abnormal-status/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/my-publish/components/abnormal-status/index.js";define("sub-package-seller/pages/my-publish/components/abnormal-status/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6047],{"/jk5":function(){Component({properties:{image:{type:String,value:"https://gw.alicdn.com/imgextra/i4/O1CN01I2fGjo1ov2WHP6KSY_!!6000000005286-2-tps-332-343.png"},title:{type:String,value:""},subtitle:{type:String,value:""},buttonText:{type:String,value:""}},data:{},methods:{buttonClick:function(){this.triggerEvent("clickHandler",{})}}})}},function(t){t(t.s="/jk5")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-seller/pages/my-publish/components/abnormal-status/index.js'});require("sub-package-seller/pages/my-publish/components/abnormal-status/index.js");