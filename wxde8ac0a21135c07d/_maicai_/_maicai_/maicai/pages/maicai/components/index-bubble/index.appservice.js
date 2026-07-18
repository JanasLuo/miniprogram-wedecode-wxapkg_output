$gwx61_XC_121=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_121 || [];
function gz$gwx61_XC_121_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_121_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_121_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_121_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'operateBubbleData']])
Z([3,'gotoOperateBubble'])
Z([a,[3,'operate-bubble '],[[2,'?:'],[[7],[3,'isScroll']],[1,'hidden'],[1,'']]])
Z([[7],[3,'anonymousState__temp']])
Z([3,'operate-bubble-image'])
Z([[6],[[7],[3,'operateBubbleData']],[3,'picUrl']])
Z([[7],[3,'anonymousState__temp2']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_121_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_121_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_121=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_121=true;
var x=['./maicai/pages/maicai/components/index-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_121_1()
var oDZB=_v()
_(r,oDZB)
if(_oz(z,0,e,s,gg)){oDZB.wxVkey=1
var xEZB=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oFZB=_mz(z,'bitc-image',['class',4,'src',1,'webpConf',2],[],e,s,gg)
_(xEZB,oFZB)
_(oDZB,xEZB)
}
oDZB.wxXCkey=1
oDZB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_121";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_121();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/index-bubble/index.wxml'] = [$gwx61_XC_121, './maicai/pages/maicai/components/index-bubble/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/index-bubble/index.wxml'] = $gwx61_XC_121( './maicai/pages/maicai/components/index-bubble/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/index-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/index-bubble/index.js";define("maicai/pages/maicai/components/index-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor"),t=(e.Component,e.getApp),a=require("../../../../npm/@babel/runtime/helpers/interopRequireWildcard.js").default,r=require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default;exports.__esModule=!0,exports.default=void 0;var s=r(require("../../../../npm/@babel/runtime/regenerator/index.js")),n=r(require("../../../../npm/@babel/runtime/helpers/asyncToGenerator.js")),i=r(require("../../../../npm/@babel/runtime/helpers/assertThisInitialized.js")),o=r(require("../../../../npm/@babel/runtime/helpers/inheritsLoose.js")),u=r(require("../../../../npm/@babel/runtime/helpers/defineProperty.js")),l=a(require("../../../../npm/mp-jsx/lib/index.js")),p=require("../../../../utils/env.js"),m=require("../../../../utils/r.js"),b=require("../../../../utils/component.js"),c=require("../../../../npm/mp-jsx/lib/internal/index.js"),h=(c.internal_safe_get,c.internal_get_original,c.internal_inline_style,c.getElementById,c.propsManager,c.genCompid,c.genLoopCompid,t()),d=function(e){function t(){for(var t,a=arguments.length,r=new Array(a),s=0;s<a;s++)r[s]=arguments[s];return t=e.call.apply(e,[this].concat(r))||this,(0,u.default)((0,i.default)(t),"$usedState",["anonymousState__temp","anonymousState__temp2","operateBubbleData"]),(0,u.default)((0,i.default)(t),"customComponents",[]),t}(0,o.default)(t,e);var a,r=t.prototype;return r._constructor=function(){this.timer=null,this.state={operateBubbleData:null},this.$$refs=[]},r.lxClick=function(e,t,a){h.$lxLog.mc("b_chaoshi_tqiurlpp_mc",{custom:{type_id:e,banner_id:t||"",banner_name:a||""}})},r.gotoOperateBubble=function(){this.lxClick(1,this.state.operateBubbleData&&this.state.operateBubbleData.bubbleId),this.state.operateBubbleData&&this.state.operateBubbleData.link&&h.$router.jump(this.state.operateBubbleData.link)},r.initBubbleData=(a=(0,n.default)(s.default.mark((function e(){var t;return s.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,h.$service.getIndexBubbleOperate({poi:h.$poiId});case 3:(t=e.sent)?this.setState({operateBubbleData:t}):this.setState({operateBubbleData:null}),e.next=11;break;case 7:e.prev=7,e.t0=e.catch(0),console.error(e.t0),h.page()&&h.page().toast&&h.page().toast(e.t0&&e.t0.message||"获取气泡信息失败");case 11:case"end":return e.stop()}}),e,this,[[0,7]])}))),function(){return a.apply(this,arguments)}),r.getCustomStyle=function(){return(0,p.isWXMT)()?h.getModule("systemInfo")&&h.getModule("systemInfo").getSystemInfo()&&h.getModule("systemInfo").getSystemInfo().isIpx?"bottom: "+(m.themes.customTabBarHeightIpx+30)+"rpx;":"bottom: "+(m.themes.customTabBarHeight+30)+"rpx;":""},r._createData=function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix;var e=this.__state.operateBubbleData?this.getCustomStyle():null,t=this.__state.operateBubbleData?{width:"140rpx",height:"140rpx"}:null;return Object.assign(this.__state,{anonymousState__temp:e,anonymousState__temp2:t}),this.__state},t}(l.Component);exports.default=d,(0,u.default)(d,"$$events",[]),(0,u.default)(d,"$$componentPath","opt/jenkins/workspace/6709789-mtweb-ruler-core-test/RULER-WORKSPACE/src/pages/maicai/components/index-bubble/index"),d.defaultProps={isScroll:!1},b(l.createComponent(d));
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/index-bubble/index.js'});require("maicai/pages/maicai/components/index-bubble/index.js");