$gwx96_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_32 || [];
function gz$gwx96_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([[7],[3,'display']])
Z([1,true])
Z([[6],[[6],[[7],[3,'billInfo']],[3,'platformDiscountInfo']],[3,'name']])
Z([3,'info-content'])
Z([3,'fixedContent'])
Z([a,[3,'height: '],[[2,'+'],[[7],[3,'scrollViewHeight']],[1,'rpx']]])
Z([[2,'&&'],[[6],[[7],[3,'billInfo']],[3,'platformDiscountInfo']],[[6],[[6],[[7],[3,'billInfo']],[3,'platformDiscountInfo']],[3,'reducePriceSum']]])
Z([[6],[[6],[[6],[[7],[3,'billInfo']],[3,'platformDiscountInfo']],[3,'activityDiscountDetails']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_32=true;
var x=['./mtMall/components/integrationOrder/components/platformDiscountPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_32_1()
var h1P=_mz(z,'popup',['bindclose',0,'display',1,'fixedContent',1,'title',2],[],e,s,gg)
var o2P=_mz(z,'view',['class',4,'slot',1],[],e,s,gg)
var c3P=_mz(z,'scroll-view',['scrollY',-1,'style',6],[],e,s,gg)
var o4P=_v()
_(c3P,o4P)
if(_oz(z,7,e,s,gg)){o4P.wxVkey=1
}
var l5P=_v()
_(c3P,l5P)
if(_oz(z,8,e,s,gg)){l5P.wxVkey=1
}
o4P.wxXCkey=1
l5P.wxXCkey=1
_(o2P,c3P)
_(h1P,o2P)
_(r,h1P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/integrationOrder/components/platformDiscountPopup/index.wxml'] = [$gwx96_XC_32, './mtMall/components/integrationOrder/components/platformDiscountPopup/index.wxml'];else __wxAppCode__['mtMall/components/integrationOrder/components/platformDiscountPopup/index.wxml'] = $gwx96_XC_32( './mtMall/components/integrationOrder/components/platformDiscountPopup/index.wxml' );
	;__wxRoute = "mtMall/components/integrationOrder/components/platformDiscountPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/integrationOrder/components/platformDiscountPopup/index.js";define("mtMall/components/integrationOrder/components/platformDiscountPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{display:{type:Boolean,value:!1},billInfo:{type:Object,value:{},observer:"handleBillInfo"}},data:{scrollViewHeight:400},methods:{handleBillInfo:function(l){var e,t;(null==l||null===(e=l.platformDiscountInfo)||void 0===e||null===(t=e.activityDiscountDetails)||void 0===t?void 0:t.length)>3&&this.setData({scrollViewHeight:600})},closePopup:function(){this.triggerEvent("closePopup")}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/integrationOrder/components/platformDiscountPopup/index.js'});require("mtMall/components/integrationOrder/components/platformDiscountPopup/index.js");