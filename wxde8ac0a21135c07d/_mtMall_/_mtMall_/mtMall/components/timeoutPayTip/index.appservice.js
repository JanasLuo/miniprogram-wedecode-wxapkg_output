$gwx96_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_80 || [];
function gz$gwx96_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'handleAction'])
Z([3,'red-tips-box tag-item'])
Z([[7],[3,'lxParams']])
Z([3,'red-tips-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'tagInfo']],[3,'orderTagTitle']],[[6],[[6],[[7],[3,'tagInfo']],[3,'orderTagTitle']],[3,'msg']]])
Z([[7],[3,'isShowRightArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_80=true;
var x=['./mtMall/components/timeoutPayTip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_80_1()
var o49=_v()
_(r,o49)
if(_oz(z,0,e,s,gg)){o49.wxVkey=1
var c59=_mz(z,'view',['catch:tap',1,'class',1,'data-lxParams',2],[],e,s,gg)
var o69=_n('view')
_rz(z,o69,'class',4,e,s,gg)
var l79=_v()
_(o69,l79)
if(_oz(z,5,e,s,gg)){l79.wxVkey=1
}
var a89=_v()
_(o69,a89)
if(_oz(z,6,e,s,gg)){a89.wxVkey=1
}
l79.wxXCkey=1
a89.wxXCkey=1
_(c59,o69)
_(o49,c59)
}
o49.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/timeoutPayTip/index.wxml'] = [$gwx96_XC_80, './mtMall/components/timeoutPayTip/index.wxml'];else __wxAppCode__['mtMall/components/timeoutPayTip/index.wxml'] = $gwx96_XC_80( './mtMall/components/timeoutPayTip/index.wxml' );
	;__wxRoute = "mtMall/components/timeoutPayTip/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/timeoutPayTip/index.js";define("mtMall/components/timeoutPayTip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../utils/util.js"),r=require("../../utils/navigate.js"),o={default:0,valid:1};Component({properties:{height:{type:Number,value:64},tagInfo:{type:Object,value:{},observer:"init"},orderDetail:{type:Object,value:{}},source:{type:String,value:""},cid:{type:String,value:""},mvBid:{type:String,value:""},mcBid:{type:String,value:""},lineClamp:{type:Number,value:1},globalShop:{type:Boolean,value:!1}},data:{tagInfo:{},contentTextAry:[],isShow:!1,isShowRightArrow:!1},methods:{init:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e&&e.orderTagTitle&&this.setData({isShow:!0,tagInfo:e,contentTextAry:this.dealWithHighlight(e.orderTagContent.msg,e.orderTagContent.highLight||[]),isShowRightArrow:this.showRightArrow(e)},(function(){t.setModuleView()}))},showRightArrow:function(t){if(t&&t.orderTagAction){var e=(t.orderTagAction||{}).status,i=void 0===e?o.default:e;return!![o.default,o.valid].includes(i)}return!1},setModuleView:function(){var t="list"===this.properties.source?"b_shangou_ol_sp_group_dfybipwc_mv":"b_shangou_ol_sp_group_p9eltf9j_mv",e=this.data.mvBid;"list"===this.properties.source?this.setData({lxParams:{bid:e||t,globalId:(0,i.getSearchGlobalId)(),params:this.getLxParams()}}):i.lxCore.lx.moduleView(e||t,this.getLxParams(),{cid:this.properties.cid})},dealWithHighlight:function(t,e){return(t||"").split("").map((function(t,i){return{text:t,isHighlight:(e||[]).includes(i)}}))},handleAction:function(){var a=this.data,s=a.tagInfo,l=a.mcBid;if(s&&s.orderTagAction&&s.orderTagAction.type){var u=s.orderTagAction||{},n=u.type,d=void 0===n?"":n,g=u.status,p=void 0===g?o.default:g;if([o.default,o.valid].includes(p)&&"href"===d){var h="list"===this.properties.source?"b_shangou_ol_sp_group_dfybipwc_mc":"b_shangou_ol_sp_group_p9eltf9j_mc",c=this.getLxParams(),v=getCurrentPages(),_=v[v.length-1];i.lxCore.lx.setTagWithCtx(_,"shangou_ol_sp_group",t({},this.properties.cid,e({bid:l||h},c))),i.lxCore.lx.moduleClick(l||h,c,{cid:this.properties.cid}),(0,r.toPage)("navigateTo",s.orderTagAction.content)}}},getLxParams:function(){var t,e=this.data.orderDetail||{},r=e.spuId,o=e.skuId,a=e.poiId,s=e.orderViewId,l=this.data.tagInfo;return{spu_id:r,sku_id:o,g_source:(0,i.getGlobalGSource)()||"",delivery_status:l.logisticsStatus,information_type:l.type,poi_id:a,order_id:s,type:l.type,status:(null===(t=l.orderTagAction)||void 0===t?void 0:t.status)||""}}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/timeoutPayTip/index.js'});require("mtMall/components/timeoutPayTip/index.js");