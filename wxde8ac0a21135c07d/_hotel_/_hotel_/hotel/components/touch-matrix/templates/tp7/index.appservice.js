$gwx35_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_59 || [];
function gz$gwx35_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'top-wrapper'])
Z([3,'img'])
Z([[6],[[7],[3,'params']],[3,'couponImage']])
Z([3,'text-wrapper'])
Z([[7],[3,'countShow']])
Z([[2,'!=='],[[7],[3,'d']],[1,'00']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_59=true;
var x=['./hotel/components/touch-matrix/templates/tp7/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_59_1()
var o6T=_v()
_(r,o6T)
if(_oz(z,0,e,s,gg)){o6T.wxVkey=1
var x7T=_n('view')
_rz(z,x7T,'class',1,e,s,gg)
var o8T=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(x7T,o8T)
var f9T=_n('view')
_rz(z,f9T,'class',4,e,s,gg)
var c0T=_v()
_(f9T,c0T)
if(_oz(z,5,e,s,gg)){c0T.wxVkey=1
var hAU=_v()
_(c0T,hAU)
if(_oz(z,6,e,s,gg)){hAU.wxVkey=1
}
hAU.wxXCkey=1
}
else{c0T.wxVkey=2
}
c0T.wxXCkey=1
_(x7T,f9T)
_(o6T,x7T)
}
o6T.wxXCkey=1
o6T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/touch-matrix/templates/tp7/index.wxml'] = [$gwx35_XC_59, './hotel/components/touch-matrix/templates/tp7/index.wxml'];else __wxAppCode__['hotel/components/touch-matrix/templates/tp7/index.wxml'] = $gwx35_XC_59( './hotel/components/touch-matrix/templates/tp7/index.wxml' );
	;__wxRoute = "hotel/components/touch-matrix/templates/tp7/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/touch-matrix/templates/tp7/index.js";define("hotel/components/touch-matrix/templates/tp7/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../utils/coutDown"),e=0;Component({properties:{params:{type:Object,value:{}}},data:{show:!1,d:"",h:"",m:"",s:"",countShow:!0},lifetimes:{ready:function(){var t=this.data.params,e=t.touch_mode,i=t.couponTitle1,o=t.couponTitle2,a=t.couponTitle3,s=t.couponImage,n=t.couponExpired;8===e&&i&&o&&a&&s&&n?(this.setData({show:!0}),this.triggerEvent("displayed")):this.triggerEvent("displayFailed");try{this.init(this.data.params.couponExpired)}catch(t){}},detached:function(){e&&clearTimeout(e)}},methods:{init:function(i){var o=this,a=(0,t.countDown)(i),s=a.d,n=a.h,u=a.m,c=a.s;Number(s)<0?this.setData({countShow:!1}):(this.setData({d:s,h:n,m:u,s:c}),e=setTimeout((function(){o.init(i)}),1e3))}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/touch-matrix/templates/tp7/index.js'});require("hotel/components/touch-matrix/templates/tp7/index.js");