$gwx12_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_3 || [];
function gz$gwx12_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon'])
Z([[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'avatarURL']])
Z([[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'receive']],[[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'hasgot']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'activity']],[3,'status']],[3,'statusDesc']],[1,'notdraw']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_3=true;
var x=['./pages/coupon/draw-coupon.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_3_1()
var bUB=e_[x[0]].j
var oVB=_n('view')
_rz(z,oVB,'class',0,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,1,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,2,e,s,gg)){oXB.wxVkey=1
}
else{oXB.wxVkey=2
var fYB=_v()
_(oXB,fYB)
if(_oz(z,3,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
xWB.wxXCkey=1
oXB.wxXCkey=1
_(r,oVB)
_ic(x[1],e_,x[0],e,s,r,gg);
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coupon/draw-coupon.wxml'] = [$gwx12_XC_3, './pages/coupon/draw-coupon.wxml'];else __wxAppCode__['pages/coupon/draw-coupon.wxml'] = $gwx12_XC_3( './pages/coupon/draw-coupon.wxml' );
	;__wxRoute = "pages/coupon/draw-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coupon/draw-coupon.js";define("pages/coupon/draw-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp(),e={0:{statusDesc:"receive",statusText:"恭喜您领取成功"},1:{statusDesc:"hasgot",statusText:"您已领过",infoText:["您已经领过啦","不要贪心哦～"],avatarURL:"https://p1.meituan.net/mmdb/80bc27cd666f97dcfa90abac2141ad5b12152.png"},2:{statusDesc:"empty",statusText:"抢光了",infoText:["优惠券被抢空了","下次早点来哦"],avatarURL:"https://p1.meituan.net/mmdb/85ffc348452304c7ad54de12ff35c8dd10942.png"},3:{statusDesc:"notstart",statusText:"活动未开始",infoText:["活动还没开始哦","请晚点再来"],avatarURL:"https://p1.meituan.net/mmdb/2b989c09e81932f3b501729d70da14ac12465.png"},4:{statusDesc:"end",statusText:"活动已结束",infoText:["活动已经结束啦","下次早点来哦~"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"},5:{statusDesc:"noright",statusText:"抢光了",infoText:["优惠券被抢空了","下次早点来哦"],avatarURL:"https://p1.meituan.net/mmdb/85ffc348452304c7ad54de12ff35c8dd10942.png"},99:{statusDesc:"error",statusText:"领取失败",infoText:["领取失败","请稍后再试"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"},notdraw:{statusDesc:"notdraw",infoText:["你有一个电影红包未领取"]},toohot:{statusDesc:"toohot",statusText:"火爆抢票中",infoText:["活动过于火爆","请稍后再试"],avatarURL:"https://p1.meituan.net/mmdb/f7880411af159c52303db96c6b13bdce11913.png"}},a={status:e.notdraw,pageTitle:"猫眼电影优惠券"},s={status:e.toohot,pageTitle:"猫眼电影优惠券"},i={status:e[99],pageTitle:"猫眼电影优惠券"},n={status:e[5],pageTitle:"猫眼电影优惠券"},o=void 0,c=void 0,r=!1;t.MoviePage({data:{activity:a,hadTolerance:!1},val_cid:"c_emiiz61i",activity_codes:[],onLoad:function(t){wx.hideShareMenu();var e=t.activity_code,a=void 0===e?"":e;this.activity_codes=a.split(/,|，/),0===this.activity_codes.length?this.toast("活动code错误"):this.loginRefresh()},loginRefresh:function(){var e=this,i=t.get("user").token;i?(setTimeout((function(){r||(e.loading(!1),e.setData({activity:s,hadTolerance:!0}),o&&o.abort(),c&&c.abort())}),3500),this.queryCoupon(i).then((function(a){e.data.hadTolerance||("receive"===a.status.statusDesc?e.drawCoupon(a,i):(t.title(a.pageTitle),r=!0,e.setData({activity:a}),e.loading(!1),"hasgot"===a.status.statusDesc?e.receiveCouponStats(a.activityId):e.stats("b_6ukhrj7z",{activity_id:a.activityId})))}))):(this.setData({activity:a}),t.title(a.pageTitle))},queryCoupon:function(a){var c=this;return this.loading(!0),(o=t.request()).get("/market/user/center/query.json").query({channel_id:t.channelId,token:a,enter_type:4,activity_codes:JSON.stringify(this.activity_codes)}).host("api").end().then((function(t){var a=t.body,i=a.success,o=a.data,c=a.errMsg,r=a.code;if(!i){if(1===r)return s;if(6===r)return n;throw c}if(!o||!o.length||0===o.length)throw new Error("获取活动信息失败");return(o=o[0]).status=e[o.status]||e[99],o})).catch((function(t){return c.reportError({message:"领券页查询失败",error:{message:t.message,stack:t.stack}}),i}))},drawCoupon:function(a,s){var i=this,n=a.activityId,o=a.activityCode,d=a.orderId;(c=t.request()).post("/market/user/center/draw.json").send({channel_id:t.channelId,token:s,activityCode:o,activityId:n,orderId:d}).host("api").end().then((function(t){var s=t.body,o=s.success,c=s.errMsg,r=s.code;if(!o)if(1===r)a.status=e.toohot;else{if(6!==r)throw c;a.status=e[2]}return i.receiveCouponStats(n),a})).catch((function(t){return i.stats("b_6ukhrj7z",{activity_id:n}),a.status=e[99],i.reportError({message:"领券页领取失败",error:{message:t.message,stack:t.stack}}),a})).then((function(e){i.data.hadTolerance||(t.title(e.pageTitle),r=!0,i.setData({activity:e}),i.loading(!1))}))},receiveCouponStats:function(t){this.stats("b_8nydoku6",{activity_id:t}),this.stats("b_ia61ujqj",{activity_id:t})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/coupon/draw-coupon.js'});require("pages/coupon/draw-coupon.js");