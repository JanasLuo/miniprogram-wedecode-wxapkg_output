$gwx54_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_103 || [];
function gz$gwx54_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-235']])
Z([[6],[[12],[[7],[3,'getBrandColors']],[[5]]],[3,'mainColor']])
Z([3,'body2'])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_103=true;
var x=['./food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_103_1()
var oL6=_v()
_(r,oL6)
if(_oz(z,0,e,s,gg)){oL6.wxVkey=1
var cM6=_mz(z,'_max_leez-text',['__tagId',1,'color',1,'type',2],[],e,s,gg)
_(oL6,cM6)
}
oL6.wxXCkey=1
oL6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.wxml'] = [$gwx54_XC_103, './food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.wxml'];else __wxAppCode__['food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.wxml'] = $gwx54_XC_103( './food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.wxml' );
	;__wxRoute = "food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.js";define("food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../../../npm/@max/jsx2mp-runtime_1.0.17"),r=require("../../../../../../npm/_max/leez-context_2.5.38/lib/main/index.js");function n(n){var i=n.onFinish,o=(0,t.useState)(60),a=e(o,2),u=a[0],s=a[1],c=(0,t.useRef)(0);(0,t.useEffect)((function(){return c.current=setInterval((function(){s(u-1),u<=1&&i()}),1e3),function(){c.current&&clearInterval(c.current)}}),[u,i]),this._updateChildProps("235",{type:"body2",color:(0,r.getBrandColors)().mainColor}),this._updateData({_d0:u}),this._updateMethods({})}var i;i=(0,t.memo)(n),Component((0,t.createComponent)(i,{}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.js'});require("food2/pages/group-order-submit-max/modules/VipCard/VipPhone/Modal/Counter/Counter.js");