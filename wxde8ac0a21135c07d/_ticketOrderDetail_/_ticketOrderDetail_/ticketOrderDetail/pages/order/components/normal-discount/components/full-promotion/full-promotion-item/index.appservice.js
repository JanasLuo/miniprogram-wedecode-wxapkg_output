$gwx79_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_97 || [];
function gz$gwx79_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChangeFullPromotion'])
Z([a,[3,'full-promotion-item, '],[[2,'?:'],[[7],[3,'isBigFont']],[1,'full-promotion-item_care'],[1,'']]])
Z([3,'full-promotion-item__price'])
Z([[6],[[7],[3,'fullPromotionItem']],[3,'selected']])
Z([[2,'!'],[[7],[3,'isHidden']]])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_97=true;
var x=['./ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_97_1()
var oD1=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xE1=_n('view')
_rz(z,xE1,'class',2,e,s,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,3,e,s,gg)){oF1.wxVkey=1
}
var fG1=_v()
_(xE1,fG1)
if(_oz(z,4,e,s,gg)){fG1.wxVkey=1
}
oF1.wxXCkey=1
fG1.wxXCkey=1
_(oD1,xE1)
_(r,oD1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.wxml'] = [$gwx79_XC_97, './ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.wxml'];else __wxAppCode__['ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.wxml'] = $gwx79_XC_97( './ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.wxml' );
	;__wxRoute = "ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.js";define("ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../common/utils/event-types"),t=a(require("../../../../../../../common/utils/event-bus")),o=require("../../../../../data-center/index"),i=a(require("../../../../../../../common/lxLog"));function a(e){return e&&e.__esModule?e:{default:e}}Component({properties:{fullPromotionItem:Object,isBigFont:{type:Boolean,value:!1},isHidden:{type:Boolean,value:!1}},ready:function(){i.default.moduleView("b_travel_jg7v956q_mv",{deal_id:o.Data.currentDealId,poi_id:o.Data.poiId,item_type:"立减"})},methods:{onChangeFullPromotion:function(){var a=this.data.fullPromotionItem;i.default.moduleClick("b_travel_jg7v956q_mc",{deal_id:o.Data.currentDealId,poi_id:o.Data.poiId,item_type:"立减",type:a&&a.selected?"选中":"取消"}),t.default.$emit(e.Order.UPDATE_FULL_PROMOTION,a)}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.js'});require("ticketOrderDetail/pages/order/components/normal-discount/components/full-promotion/full-promotion-item/index.js");