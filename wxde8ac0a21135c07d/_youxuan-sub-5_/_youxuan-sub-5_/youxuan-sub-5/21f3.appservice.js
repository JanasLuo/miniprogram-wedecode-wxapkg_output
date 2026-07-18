$gwx41_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_19 || [];
function gz$gwx41_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'brandCouponList']])
Z([3,'goToUse'])
Z([3,'receiveCoupon'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_19=true;
var x=['./youxuan-sub-5/21f3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_19_1()
var oJM=_v()
_(r,oJM)
var cKM=function(lMM,oLM,aNM,gg){
var ePM=_mz(z,'debj',['bind:goToUse',1,'bind:receiveCoupon',1,'current',2,'index',3],[],lMM,oLM,gg)
_(aNM,ePM)
return aNM
}
oJM.wxXCkey=4
_2z(z,0,cKM,e,s,gg,oJM,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/21f3.wxml'] = [$gwx41_XC_19, './youxuan-sub-5/21f3.wxml'];else __wxAppCode__['youxuan-sub-5/21f3.wxml'] = $gwx41_XC_19( './youxuan-sub-5/21f3.wxml' );
	;__wxRoute = "youxuan-sub-5/21f3";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/21f3.js";define("youxuan-sub-5/21f3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../@babel/runtime/helpers/defineProperty"),o=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,n=o().yx_req("./7ad3.js"),u=o().yx_req("./1838.js"),r=u(o().yx_req("./8e21.js")),s=u(o().yx_req("./fb52.js")),a=u(o().yx_req("./9af8.js")),i=require("./24f9.js"),l=require("./705a.js"),d=require("./2b9f.js"),p=require("./12c0.js"),c=(o().yx_req("./b8a1.js")(t),"module_from=12"),g=o(),b={21:"抱歉，网络开小差了",2e3:"您不符合领取资格",20002:"来晚一步，券已抢光",20003:"您已经领取过了"};(0,i.defineComponent)({properties:{brandCouponList:{type:Array,value:[]}},data:{},lifetimes:{created:function(){this.newCouponIds=[]}},methods:{goToUse:function(e){var o,t=e.detail.current;if("待生效"===t.btnLabel)null==g||null==(o=g.page())||o.toast("未到有效期哦");else if(null!=t&&t.btnLink&&(null==t?void 0:t.couponStatus)===d.CouponStatusEnum.HAS_ASSIGNED)if(t.couponGoodInfoList&&1===t.couponGoodInfoList.length){var n=t.couponGoodInfoList[0].skuId;g.$router.goto("igrocery://www.grocery.com/detail?"+c,{originalPoiId:g.$poi.getPoiId(),poiIdStr_originalPoiId:g.$poiIdStr,skuId:n})}else{var u=(null==t?void 0:t.couponId)||"",r={new_addon_coupon_id:!!this.newCouponIds.includes(u)||{}};g.$router.goto(t.btnLink+"&"+c,r)}},receiveCoupon:function(o){var t=this;return(0,a.default)(n.mark((function u(){var a,i,c,f,I,_,C,L,m,v,q,y;return n.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return g.page().loading(!0),a=o.detail||{},i=a.current,c=a.index,f=(i||{}).lotteryAssignId,n.prev=3,n.next=6,(0,l.takeCouponWithTrade)({lotteryAssignIds:f?[f]:[]});case 6:_=n.sent,g.page().loading(!1),C=_&&_.result&&_.result[Object.keys(_.result)[0]],null!=_&&_.success||null!=_&&_.prizeResult&&null!=_&&_.result?(t.triggerEvent("getCurrentAssignedCoupon",{couponId:C.couponId}),t.newCouponIds=[].concat((0,s.default)(t.newCouponIds),[C.couponId]),I="成功",g.page().toast({message:"领取成功"}),t.setData(e(e(e({},"brandCouponList["+c+"].couponStatus",d.CouponStatusEnum.HAS_ASSIGNED),"brandCouponList["+c+"].btnLabel",C.btnLabel||"去使用"),"brandCouponList["+c+"].btnLink",(null==C?void 0:C.btnLink)||(null==_||null==(L=_.prizeResult)?void 0:L.btnLink)))):(I="失败",g.page().toast({message:(null==_?void 0:_.toast)||"领取失败，请稍后再试"})),g.$lxLog.mc("b_youxuan_g2ewhicl_mc",(0,r.default)({},(0,p.getNewCouponLxParams)("couponList",i,c),{sku_price:i.couponGoodInfoList[0].amount||"-999",coupon_get_status:I?"领取"+I:"-999"})),n.next=21;break;case 13:n.prev=13,n.t0=n.catch(3),g.page().loading(!1),20002===(null==n.t0||null==(m=n.t0.data)?void 0:m.code)&&t.setData(e({},"brandCouponList["+c+"].couponStatus",d.CouponStatusEnum.NO_STOCK)),y=null!=n.t0&&null!=(v=n.t0.data)&&v.code&&b[null==n.t0||null==(q=n.t0.data)?void 0:q.code]?b[n.t0.data.code]:"抱歉，网络开小差了",g.page().toast({message:y}),I="失败";case 21:case"end":return n.stop()}}),u,null,[[3,13]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/21f3.js'});require("youxuan-sub-5/21f3.js");