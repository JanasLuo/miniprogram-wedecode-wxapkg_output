$gwx54_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_72 || [];
function gz$gwx54_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d0']])
Z([a,[[7],[3,'__tagId']],[3,'-96']])
Z([[7],[3,'_d1']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d3']])
Z([1,1])
Z([3,'_e0'])
Z([1,true])
Z([3,'赠品券'])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_72=true;
var x=['./food2/pages/group-order-submit-max/modules/Gift/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_72_1()
var c0T=_v()
_(r,c0T)
if(_oz(z,0,e,s,gg)){c0T.wxVkey=1
var hAU=_v()
_(c0T,hAU)
if(_oz(z,1,e,s,gg)){hAU.wxVkey=1
var oBU=_mz(z,'c-e84eb6',['__tagId',2,'iconUrl',1,'label',2,'labelColorType',3,'labelLineClamp',4,'onPress',5,'showSepLine',6,'title',7],[],e,s,gg)
_(hAU,oBU)
}
hAU.wxXCkey=1
hAU.wxXCkey=3
}
c0T.wxXCkey=1
c0T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/group-order-submit-max/modules/Gift/index.wxml'] = [$gwx54_XC_72, './food2/pages/group-order-submit-max/modules/Gift/index.wxml'];else __wxAppCode__['food2/pages/group-order-submit-max/modules/Gift/index.wxml'] = $gwx54_XC_72( './food2/pages/group-order-submit-max/modules/Gift/index.wxml' );
	;__wxRoute = "food2/pages/group-order-submit-max/modules/Gift/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/group-order-submit-max/modules/Gift/index.js";define("food2/pages/group-order-submit-max/modules/Gift/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@max/jsx2mp-runtime_1.0.17"),t=require("../../base/index");var l=function(l){var i=(0,t.createModuleSelectorHook)(l.moduleKey),n=(0,t.useEventEmitter)(l.moduleKey).emit,o=(0,t.useMcReport)(),a=(0,t.useMvReport)(),d=i((function(e){return e})),r=null==d?void 0:d.selected,u=(null==d?void 0:d.promotions)||[],s=null==d?void 0:d.quantity,c=null==d?void 0:d.dealId,p=!!(null==u?void 0:u.length),m=(0,e.useRef)(!1);(0,e.useEffect)((function(){!m.current&&p&&(a("b_meishi_516k23kj_mv",{deal_id:c}),m.current=!0)}),[p,c,a]);var b=function(e){var t=e.promotions,l=e.selected,i=e.quantity;if(i&&i>1)return{label:"暂无可用",disabled:!0};if(l)return{label:l.promotionDetail.title||"",disabled:!1};return{label:"".concat(t.length," 选 1"),disabled:!1}}({promotions:u,selected:r,quantity:s}),_=b.label,v=b.disabled?"disabled":"active",f=function(){n("openModal"),o("b_meishi_516k23kj_mc",{deal_id:c})},h="https://p0.meituan.net/travelcube/6bc248c5941f4be0c99ae97e8ea57b2e2279.png";this._updateChildProps("96",{onPress:f,showSepLine:!0,iconUrl:h,title:"赠品券",label:_,labelLineClamp:1,labelColorType:v}),this._updateData({_d0:p,_d1:h,_d2:_,_d3:v}),this._updateMethods({_e0:f})};Component((0,e.createComponent)(l,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/group-order-submit-max/modules/Gift/index.js'});require("food2/pages/group-order-submit-max/modules/Gift/index.js");