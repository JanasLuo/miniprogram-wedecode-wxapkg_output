$gwx96_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_29 || [];
function gz$gwx96_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleShow'])
Z([3,'detail-box link-flag'])
Z([[6],[[7],[3,'fullGiftInfo']],[3,'lxParams']])
Z([[6],[[7],[3,'fullGiftInfo']],[3,'count']])
Z([[6],[[7],[3,'fullGiftInfo']],[3,'products']])
Z([3,'8rpx'])
Z([3,'img-item'])
Z([[9],[[9],[[9],[[8],'w',[1,64]],[[8],'h',[1,64]]],[[8],'c',[1,1]]],[[8],'q',[1,80]]])
Z([[6],[[7],[3,'item']],[3,'skuImgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_29=true;
var x=['./mtMall/components/integrationOrder/components/fullGiftActivity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_29_1()
var h3N=_mz(z,'view',['catch:tap',0,'class',1,'data-lx-params',1],[],e,s,gg)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,3,e,s,gg)){o4N.wxVkey=1
}
var c5N=_v()
_(h3N,c5N)
var o6N=function(a8N,l7N,t9N,gg){
var bAO=_mz(z,'thh-image',['borderRadius',5,'class',1,'clipping',2,'src',3],[],a8N,l7N,gg)
_(t9N,bAO)
return t9N
}
c5N.wxXCkey=4
_2z(z,4,o6N,e,s,gg,c5N,'item','index','')
o4N.wxXCkey=1
_(r,h3N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/integrationOrder/components/fullGiftActivity/index.wxml'] = [$gwx96_XC_29, './mtMall/components/integrationOrder/components/fullGiftActivity/index.wxml'];else __wxAppCode__['mtMall/components/integrationOrder/components/fullGiftActivity/index.wxml'] = $gwx96_XC_29( './mtMall/components/integrationOrder/components/fullGiftActivity/index.wxml' );
	;__wxRoute = "mtMall/components/integrationOrder/components/fullGiftActivity/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/integrationOrder/components/fullGiftActivity/index.js";define("mtMall/components/integrationOrder/components/fullGiftActivity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{fullGiftInfo:{type:Object,value:{}},newStyleClass:{type:Boolean,value:!1}},data:{},methods:{handleShow:function(t){var e,l;this.triggerEvent("showPopup",{info:this.data.fullGiftInfo,lxParams:null==t||null===(e=t.currentTarget)||void 0===e||null===(l=e.dataset)||void 0===l?void 0:l.lxParams})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/integrationOrder/components/fullGiftActivity/index.js'});require("mtMall/components/integrationOrder/components/fullGiftActivity/index.js");