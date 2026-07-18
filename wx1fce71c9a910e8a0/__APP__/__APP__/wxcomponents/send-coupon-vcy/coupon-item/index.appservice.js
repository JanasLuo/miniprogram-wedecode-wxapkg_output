$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([a,[3,'background:'],[[7],[3,'imagePath']],[3,'statics/coupon_home_itemBg.png']])
Z([3,'coupon-info-right'])
Z([[2,'=='],[[6],[[7],[3,'couponItem']],[3,'im_type']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'ustatus']],[1,0]])
Z([3,'sendCouponCallback'])
Z([[4],[[5],[[5],[[6],[[7],[3,'couponItem']],[3,'sign']]],[[6],[[7],[3,'couponItem']],[3,'merchant']]]])
Z([[4],[[5],[[7],[3,'couponItem']]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'ustatus']],[1,1]],[[7],[3,'imagePath']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./wxcomponents/send-coupon-vcy/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var xWB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',2,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,3,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,4,e,s,gg)){h1B.wxVkey=1
var o2B=_mz(z,'send-coupon',['bind:sendCouponCallback',5,'signInfo',1,'stocks',2],[],e,s,gg)
_(h1B,o2B)
}
else{h1B.wxVkey=2
}
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,8,e,s,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['wxcomponents/send-coupon-vcy/coupon-item/index.wxml'] = [$gwx_XC_10, './wxcomponents/send-coupon-vcy/coupon-item/index.wxml'];else __wxAppCode__['wxcomponents/send-coupon-vcy/coupon-item/index.wxml'] = $gwx_XC_10( './wxcomponents/send-coupon-vcy/coupon-item/index.wxml' );
	;__wxRoute = "wxcomponents/send-coupon-vcy/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="wxcomponents/send-coupon-vcy/coupon-item/index.js";define("wxcomponents/send-coupon-vcy/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../server/api");Component({options:{styleIsolation:"isolated"},properties:{couponItem:{type:Object,value:{}}},data:{imagePath:""},lifetimes:{attached:function(){var e=wx._hwjShareData.imagePath;this.setData({imagePath:e})}},methods:{bindGoCouponDetail:function(o){return a(e().mark((function a(){var n,r,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=o.currentTarget.dataset.info,console.log("点击某张券",n),r={loc_name:wx._hwjShareData.loc_name,token:wx._hwjShareData.token,openid:wx._hwjShareData.openid,stock_list:[{stock_id:n.stock_id,coupon_code:n.coupon_code}]},e.next=5,(0,t.getOpenCouponParams)(r);case 5:c=e.sent,console.log("打开券详情页参数",c),c&&c.card_list&&(c.card_list.forEach((function(e){e.cardId=e.card_id,e.openCardParams=e.open_params,delete e.card_id,delete e.open_params})),wx.openCard({cardList:c.card_list,complete:function(e){console.log("openCard callback => ",e)}}));case 8:case"end":return e.stop()}}),a)})))()},sendCouponCallback:function(e){this.triggerEvent("sendCouponCallback",e.detail)}}});
},{isPage:false,isComponent:true,currentFile:'wxcomponents/send-coupon-vcy/coupon-item/index.js'});require("wxcomponents/send-coupon-vcy/coupon-item/index.js");