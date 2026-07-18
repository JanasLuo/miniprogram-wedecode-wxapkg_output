$gwx56_XC_140=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_140 || [];
function gz$gwx56_XC_140_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_140_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_140_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_140_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeDialog'])
Z([3,'dialog-panel'])
Z([3,'packet-panel'])
Z([a,[3,'height: '],[[7],[3,'backImgHeight']],[3,'rpx;']])
Z([3,'widthFix'])
Z([[7],[3,'backImg']])
Z([a,[3,'width: 710rpx; height: '],z[3][2],[3,'rpx; position: absolute;']])
Z([3,'coupon-container'])
Z([1,true])
Z([a,z[3][1],[[7],[3,'couponContainerHeight']],z[3][3]])
Z([[7],[3,'couponList']])
Z([3,'coupon_id'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,1]])
Z([3,'btn-panel'])
Z([a,z[3][1],[[7],[3,'frontImgHeight']],z[3][3]])
Z(z[4])
Z([[7],[3,'frontImg']])
Z([a,[3,'width: 620rpx; height: '],z[15][2],[3,'rpx; position: absolute; bottom: 0;']])
Z(z[13])
Z([[2,'-'],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'etime']],[[6],[[6],[[7],[3,'couponList']],[1,0]],[3,'ctime']]])
Z([3,'clickCloseBtn'])
Z([3,'close-btn'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/ingee/a49527d0668ac9e6b2583eaab9d316f74165.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_140_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_140_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_140=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_140=true;
var x=['./shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_140_1()
var c8NB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var h9NB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o0NB=_mz(z,'image',['mode',4,'src',1,'style',2],[],e,s,gg)
_(h9NB,o0NB)
var cAOB=_mz(z,'scroll-view',['class',7,'scrollY',1,'style',2],[],e,s,gg)
var oBOB=_v()
_(cAOB,oBOB)
var lCOB=function(tEOB,aDOB,eFOB,gg){
var oHOB=_mz(z,'coupon-card',['coupon',12,'isOnlyOne',1],[],tEOB,aDOB,gg)
_(eFOB,oHOB)
return eFOB
}
oBOB.wxXCkey=4
_2z(z,10,lCOB,e,s,gg,oBOB,'item','index','coupon_id')
_(h9NB,cAOB)
var xIOB=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var fKOB=_mz(z,'image',['mode',16,'src',1,'style',2],[],e,s,gg)
_(xIOB,fKOB)
var oJOB=_v()
_(xIOB,oJOB)
if(_oz(z,19,e,s,gg)){oJOB.wxVkey=1
var cLOB=_n('countdown')
_rz(z,cLOB,'leftSeconds',20,e,s,gg)
_(oJOB,cLOB)
}
oJOB.wxXCkey=1
oJOB.wxXCkey=3
_(h9NB,xIOB)
_(c8NB,h9NB)
var hMOB=_mz(z,'image',['bindtap',21,'class',1,'mode',2,'src',3],[],e,s,gg)
_(c8NB,hMOB)
_(r,c8NB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_140";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_140();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = [$gwx56_XC_140, './shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'];else __wxAppCode__['shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml'] = $gwx56_XC_140( './shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.wxml' );
	;__wxRoute = "shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js";define("shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../app.js"));var t=require("../../../api/analytics.js"),e={1:{frontImg:"https://p0.meituan.net/ingee/dc5ebee0de25eed55faacb98bf8c2309541813.png",frontImgHeight:385,backImg:"https://p0.meituan.net/ingee/d10109f3a0c75c01ff4c414ec1198e7f752741.png",backImgHeight:650,couponContainerHeight:160,btnBottomHeight:85},2:{frontImg:"https://p0.meituan.net/ingee/69312da9c3491e39ef4465cdc0e590ca481439.png",frontImgHeight:305,backImg:"https://p0.meituan.net/ingee/c6af619692bec9be55c3d1604056e24a775246.png",backImgHeight:700,couponContainerHeight:300,btnBottomHeight:85},3:{frontImg:"https://p0.meituan.net/ingee/70a1bd709b6c026e00119f2f86a3249b419867.png",frontImgHeight:260,backImg:"https://p0.meituan.net/ingee/a9b70952a8841c44145870142d67db8b876376.png",backImgHeight:860,couponContainerHeight:500,btnBottomHeight:50}};Component({properties:{couponList:{type:Array}},observers:{couponList:function(t){var n=(t||[]).length;0!==n&&(n>3&&(n=3),this.setData({frontImg:e[n].frontImg,frontImgHeight:e[n].frontImgHeight,backImg:e[n].backImg,backImgHeight:e[n].backImgHeight,couponContainerHeight:e[n].couponContainerHeight,btnBottomHeight:e[n].btnBottomHeight}))}},methods:{openDialog:function(){this.triggerEvent("displayCouponPacket")},clickUseBtn:function(){this.triggerEvent("hiddenCouponPacket"),this._lxUseBtnClick()},clickCloseBtn:function(){this.triggerEvent("hiddenCouponPacket"),this._lxCloseBtnClick()},_lxCouponPacketView:function(){(0,t.event)({event_type:"view",val_bid:"b_waimai_4v904pe3_mv",val_lab:{}})},_lxUseBtnClick:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_jmlzgvay_mc",val_lab:{}})},_lxCloseBtnClick:function(){(0,t.event)({event_type:"click",val_bid:"b_waimai_o994ensx_mc",val_lab:{}})}},attached:function(){this._lxCouponPacketView()}});
},{isPage:false,isComponent:true,currentFile:'shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js'});require("shangou/sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index.js");