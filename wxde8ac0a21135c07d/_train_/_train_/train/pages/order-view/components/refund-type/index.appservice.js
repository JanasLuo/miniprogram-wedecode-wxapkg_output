$gwx97_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_80 || [];
function gz$gwx97_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'paperReturnInfo']],[3,'isShowPaperReturnInfo']])
Z(z[0])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'paperReturnInfo']],[3,'paperReturnType']],[1,4]],[1,'温馨提示'],[1,'当前无法线上退票']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_80=true;
var x=['./train/pages/order-view/components/refund-type/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_80_1()
var tYQ=_v()
_(r,tYQ)
if(_oz(z,0,e,s,gg)){tYQ.wxVkey=1
var eZQ=_mz(z,'half-modal',['show',1,'title',1],[],e,s,gg)
_(tYQ,eZQ)
}
tYQ.wxXCkey=1
tYQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = [$gwx97_XC_80, './train/pages/order-view/components/refund-type/index.wxml'];else __wxAppCode__['train/pages/order-view/components/refund-type/index.wxml'] = $gwx97_XC_80( './train/pages/order-view/components/refund-type/index.wxml' );
	;__wxRoute = "train/pages/order-view/components/refund-type/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/components/refund-type/index.js";define("train/pages/order-view/components/refund-type/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{paperReturnInfo:{type:Object,value:{},observer:function(t){var r=t||{},n=r.isShowPaperReturnInfo,a=r.paperReturnType;n&&(4===a?e.default.moduleView("b_traffic_f7wjnyup_mv"):3===a&&e.default.moduleView("b_traffic_mizbho8t_mv"))}}},data:{},methods:{cancelRefundTypeHandler:function(){3===(this.data.paperReturnInfo||{}).paperReturnType&&e.default.moduleClick("b_traffic_eyfglw4o_mc",{button_name:"前往车站退票"}),this.triggerEvent("cancelRefundTypeHandler")},confirmRefundTypeHandler:function(){e.default.moduleClick("b_traffic_eyfglw4o_mc",{button_name:"跑腿代退¥15/人"}),this.triggerEvent("confirmRefundTypeHandler")}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/order-view/components/refund-type/index.js'});require("train/pages/order-view/components/refund-type/index.js");