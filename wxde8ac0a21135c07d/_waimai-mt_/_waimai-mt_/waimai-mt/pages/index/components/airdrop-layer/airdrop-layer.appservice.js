$gwx65_XC_135=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_135 || [];
function gz$gwx65_XC_135_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_135_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_135_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_135_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAirdropLayer']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_135_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_135_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_135=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_135=true;
var x=['./waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_135_1()
var o24=_v()
_(r,o24)
if(_oz(z,0,e,s,gg)){o24.wxVkey=1
}
o24.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_135";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_135();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.wxml'] = [$gwx65_XC_135, './waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.wxml'] = $gwx65_XC_135( './waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/airdrop-layer/airdrop-layer";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.js";define("waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js"),r=e.Component,t=e.wx,a=e.getApp,i=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),n=i(require("../../../../npm/babel/runtime7_2_0/regenerator/index.js")),o=i(require("../../../../components/webp/webp.js")),s=require("../../../../components/login-sdkV2/index.js"),l=require("../../../../utils/lx.js"),p=require("../../../../utils/webview-link-generator.js"),u=require("../../../../utils/openWxChannel.js"),c=require("../../../../utils/throttle.js");r({properties:{container:{type:Number,value:0},paddingBottom:{type:Number,value:0},airdropLayerData:{type:Object,value:{}}},data:{showAirdropLayer:!1,airdropLayerBackground:""},ready:function(){var e=this;try{var r=this.data.airdropLayerData;this.jumpHandle=c((function(r){(0,u.isWxChannel)(r)?(0,u.openWxChannel)(r):t.navigateTo({url:(0,p.linkGeneratorSync)({url:e.data.airdropLayerData.linkUrl}),fail:function(){}})}),500),r.picUrl&&r.linkUrl&&this.setData({showAirdropLayer:!0,airdropLayerBackground:(0,o.default)(r.picUrl)}),this.report(l.lxMge.view,"b_waimai_b95dnrjp_mv")}catch(e){}},methods:{report:function(e,r){var t,a;return n.default.async((function(i){for(;;)switch(i.prev=i.next){case 0:return t=this.data.airdropLayerData,i.next=3,n.default.awrap(s.loginPlugin.getToken());case 3:if(!i.sent){i.next=7;break}i.t0=1,i.next=8;break;case 7:i.t0=0;case 8:a=i.t0,e(r,{entry_item_id:t.resourceId,pop_type:t.popType||0,is_login:a,channel_id:0});case 10:case"end":return i.stop()}}),null,this)},closeLayer:function(){this.reportClose(),this.triggerEvent("closeLayer"),a().eventBus.fire("airdrop:close")},reportClose:function(){this.report(l.lxMge.click,"b_waimai_7x85f9qm_mc")},onClickLayer:function(){this.report(l.lxMge.click,"b_waimai_qk89hxg2_mc");var e=this.data.airdropLayerData.linkUrl;this.jumpHandle(e),this.setData({showAirdropLayer:!1}),this.triggerEvent("closeLayer")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.js'});require("waimai-mt/pages/index/components/airdrop-layer/airdrop-layer.js");