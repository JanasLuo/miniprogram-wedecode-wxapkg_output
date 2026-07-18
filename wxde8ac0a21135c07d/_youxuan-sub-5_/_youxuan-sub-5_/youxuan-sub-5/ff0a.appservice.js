$gwx41_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_109 || [];
function gz$gwx41_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'CouponLists']],[3,'length']])
Z([[6],[[7],[3,'validCouponLists']],[3,'length']])
Z([[7],[3,'validCouponLists']])
Z([[6],[[7],[3,'item']],[3,'couponCode']])
Z([3,'couponlist-item-inner'])
Z([[2,'!'],[[7],[3,'isWXMT']]])
Z([3,'goInvalid'])
Z([3,'openCityScopePop'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'validCouponLists']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]],[[2,'==='],[[6],[[7],[3,'invalidCouponLists']],[3,'length']],[1,0]]],[1,0],[1,18]],[3,'rpx;']])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'couponList'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'couponGoodInfoList']]]],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'couponGoodInfoList']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'CURRENTSTATUS']],[3,'NO_USE']]],[[6],[[7],[3,'invalidCouponLists']],[3,'length']]])
Z([[7],[3,'invalidCouponLists']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([a,z[8][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'invalidCouponLists']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,0],[1,18]],z[8][3]])
Z(z[9])
Z(z[11])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'couponGoodInfoList']]]],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'couponGoodInfoList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'CURRENTSTATUS']],[3,'NO_USE']]],[[2,'>'],[[6],[[7],[3,'validCouponLists']],[3,'length']],[1,100]]])
Z([[7],[3,'isShowLoading']])
Z([3,'couponlist-item-loading__icon'])
Z([3,'https://p0.meituan.net/mallimgs/acfe9ca90c7b76e6ab5941752a05c2c52097.png'])
Z([[9],[[8],'width',[1,'30rpx']],[[8],'height',[1,'30rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_109=true;
var x=['./youxuan-sub-5/ff0a.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_109_1()
var tOEB=_v()
_(r,tOEB)
if(_oz(z,0,e,s,gg)){tOEB.wxVkey=1
var ePEB=_v()
_(tOEB,ePEB)
if(_oz(z,1,e,s,gg)){ePEB.wxVkey=1
var oTEB=_v()
_(ePEB,oTEB)
var fUEB=function(hWEB,cVEB,oXEB,gg){
var oZEB=_n('view')
_rz(z,oZEB,'class',4,hWEB,cVEB,gg)
var l1EB=_v()
_(oZEB,l1EB)
if(_oz(z,5,hWEB,cVEB,gg)){l1EB.wxVkey=1
}
else{l1EB.wxVkey=2
var a2EB=_mz(z,'jdah',['bind:goToUse',6,'bindopenCityScopePop',1,'couponStyle',2,'current',3,'data-index',4,'from',5,'isUseGoodsCoupon',6],[],hWEB,cVEB,gg)
_(l1EB,a2EB)
}
l1EB.wxXCkey=1
l1EB.wxXCkey=3
_(oXEB,oZEB)
return oXEB
}
oTEB.wxXCkey=4
_2z(z,2,fUEB,e,s,gg,oTEB,'item','index','{{item.couponCode}}')
}
var bQEB=_v()
_(tOEB,bQEB)
if(_oz(z,13,e,s,gg)){bQEB.wxVkey=1
var t3EB=_v()
_(bQEB,t3EB)
var e4EB=function(o6EB,b5EB,x7EB,gg){
var f9EB=_n('view')
_rz(z,f9EB,'class',16,o6EB,b5EB,gg)
var c0EB=_v()
_(f9EB,c0EB)
if(_oz(z,17,o6EB,b5EB,gg)){c0EB.wxVkey=1
}
else{c0EB.wxVkey=2
var hAFB=_mz(z,'jdah',['bind:goToUse',18,'bindopenCityScopePop',1,'couponStyle',2,'current',3,'from',4,'isUseGoodsCoupon',5],[],o6EB,b5EB,gg)
_(c0EB,hAFB)
}
c0EB.wxXCkey=1
c0EB.wxXCkey=3
_(x7EB,f9EB)
return x7EB
}
t3EB.wxXCkey=4
_2z(z,14,e4EB,e,s,gg,t3EB,'item','index','{{item.couponCode}}')
}
var oREB=_v()
_(tOEB,oREB)
if(_oz(z,24,e,s,gg)){oREB.wxVkey=1
}
var xSEB=_v()
_(tOEB,xSEB)
if(_oz(z,25,e,s,gg)){xSEB.wxVkey=1
var oBFB=_mz(z,'aebi',['class',26,'src',1,'webpConf',2],[],e,s,gg)
_(xSEB,oBFB)
}
ePEB.wxXCkey=1
ePEB.wxXCkey=3
bQEB.wxXCkey=1
bQEB.wxXCkey=3
oREB.wxXCkey=1
xSEB.wxXCkey=1
xSEB.wxXCkey=3
}
tOEB.wxXCkey=1
tOEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-5/ff0a.wxml'] = [$gwx41_XC_109, './youxuan-sub-5/ff0a.wxml'];else __wxAppCode__['youxuan-sub-5/ff0a.wxml'] = $gwx41_XC_109( './youxuan-sub-5/ff0a.wxml' );
	;__wxRoute = "youxuan-sub-5/ff0a";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-5/ff0a.js";define("youxuan-sub-5/ff0a.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./_api.js").qw.getApp,e=require("./_api.js").qw.Component,o=require("./7b19.js"),a=t().yx_req("./1fcc.js"),i=t().yx_req("./b8a1.js")(e),n="module_from=12",s=t();i({properties:{CouponLists:{type:Array,observer:function(t){this.data.tab===o.CURRENTSTATUS.NO_USE&&this.setData({showRec:!t.length}),this.changeData()}},recmmondCouponList:{type:Array},tab:{type:Number,value:1},invalidLabel:{type:String,value:""},total:{type:Number,value:0},isGetRemmond:{type:Boolean,value:!1},isShowLoading:{type:Boolean,value:!1},flowTag:{type:String,value:"c"},isSwitchedNoGetTab:{type:Boolean,value:!1}},data:{showAll:!1,validCouponLists:[],invalidCouponLists:[],validTotal:[],inValidTotal:[],COUPONSTATUS:o.COUPONSTATUS,CURRENTSTATUS:o.CURRENTSTATUS,showRec:!1,TAB_NAME_DICT:{1:"未使用",2:"已使用",3:"已失效"},isWXMT:(0,a.isWXMT)()},attached:function(){this.changeData()},methods:{goInvalid:function(t){var e=t.currentTarget.dataset.index,o=this.data.validCouponLists[e];if(o){var a=o.btnLink,i=o.typeDesc,r=o.addCart,c=o.couponGoodInfoList;if("商品券"!==i||r)if(c&&1===c.length){var d=c[0].skuId;s.$router.goto("igrocery://www.grocery.com/detail?"+n,{originalPoiId:s.$poi.getPoiId(),poiIdStr_originalPoiId:s.$poiIdStr,skuId:d})}else{var u={new_addon_coupon_id:!!o.fresh||{}};s.$router.goto(a+"&"+n,u)}else s.page().toast(a)}},changeData:function(){var t=this.data,e=t.CouponLists,a=void 0===e?[]:e,i=t.tab,n=[],s=[];if(!a.length)return this.triggerEvent("getShowRec",{showRec:!0}),this.setData({showRec:!0});i===o.CURRENTSTATUS.NO_USE?a.forEach((function(t){t.valid?n.push(t):s.push(t)})):a.forEach((function(t){n.push(t)}));var r=a.length===this.data.total;this.setData({validCouponLists:[].concat(n),invalidCouponLists:[].concat(s),showRec:r}),this.triggerEvent("getShowRec",{showRec:r})},updateRecGoods:function(t){this.triggerEvent("changeRec",{data:t.detail})},openCityScopePop:function(t){this.triggerEvent("openCityScopePop",t.detail)}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-5/ff0a.js'});require("youxuan-sub-5/ff0a.js");