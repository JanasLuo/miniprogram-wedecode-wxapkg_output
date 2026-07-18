$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'title']],[[2,'!'],[[7],[3,'isOnlineMovie']]]])
Z([[7],[3,'isOnlineMovie']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./pages/goods/order-result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var eBF=e_[x[0]].j
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(r,oDF)
if(_oz(z,1,e,s,gg)){oDF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
bCF.wxXCkey=1
oDF.wxXCkey=1
eBF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/order-result.wxml'] = [$gwx13_XC_2, './pages/goods/order-result.wxml'];else __wxAppCode__['pages/goods/order-result.wxml'] = $gwx13_XC_2( './pages/goods/order-result.wxml' );
	;__wxRoute = "pages/goods/order-result";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/order-result.js";define("pages/goods/order-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},n=t(require("../../scripts/utils")),o=t(require("../../scripts/config")),i=getApp(),s={0:{iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},1:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},2:{iconType:"info",btnText:"重新购买",btnHandler:"back"},3:{iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"}},a={1:{title:"支付中",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},2:{title:"支付成功",iconType:"success",btnText:"刷新结果",btnHandler:"fetchResult"},3:{title:"支付失败",iconType:"info",btnText:"重新购买",btnHandler:"back"},4:{title:"已退款",iconType:"info",btnText:"确定",btnHandler:"goToMoviePage"},5:{title:"处理中",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchResult"},6:{title:"退款中",iconType:"info",btnText:"确定",btnHandler:"goToMoviePage"}},r={4:{title:"拼团失败",iconType:"info",desc:"您来晚一步,该团已被别人拼走。支付金额会原路返回您的支付账户，预计24小时内到账",btnText:"确定",btnHandler:"goToMoviePage"},6:{title:"拼团失败",iconType:"info",desc:"您来晚一步,该团已被别人拼走。支付金额会原路返回您的支付账户，预计24小时内到账",btnText:"确定",btnHandler:"goToMoviePage"}},d={order_id:""};i.MoviePage({val_cid:"c_movie_c07htsmh",val_val:d,data:{isOnlineMovie:!1},onLoad:function(t){this.options=t,d.order_id=t.disOrderId||"",this.fetchResult()},onPullDownRefresh:function(){this.fetchResult().then(wx.stopPullDownRefresh,wx.stopPullDownRefresh)},fetchResult:function(t){var d=this;this.btnHandlerStats(t);var c=this.options,u=c.disOrderId,l=c.movieId,p=c.groupId,h=c.isPackage,f=c.isOnlineMovie,b="./order-detail?disOrderId="+u,g="/hostproxy/goods/trade/order/"+this.options.disOrderId+"/pay/result.json",v={token:i.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"};return h&&(b="/pages/vod/invite/index?orderId="+u),p?(b="/pages/vod/group-help/index?group_id="+p+"&movie_id="+l,this.options.preSell&&(b+="&preSell="+this.options.preSell),g=o.default.host.purchase+"/order/payResult",v={token:i.$user.token},this.setData({movieId:l})):l&&(b="tenVideo"===this.options.videoSource?"https://m.maoyan.com/chooseAccount?movieId="+l+"&stateCode=paySuccess&from=wxapp&token="+n.default.safeGet(i,"$user.token",""):"/pages/vod/detail/index?movieId="+l),i.request().config("barLoading",!0).get(g).header(v).query({order_id:u}).end().then((function(t){if(t.body&&p){var n=t.body.data;1!=+f||4!==n.pay_status&&6!==n.pay_status?d.setData(e({},n,a[n.pay_status])):d.setData(e({isOnlineMovie:!0},n,r[n.pay_status])),2===n.pay_status&&setTimeout((function(){i.goto(b,!0)}),800)}else if(t.body&&t.body.success){var o=t.body.data;return h&&3===o.status?d.fetchPackageResult():(d.setData(e({},o,s[o.status])),3===o.status&&setTimeout((function(){i.goto(b,!0)}),800)),o}}))},back:function(t){this.btnHandlerStats(t),wx.navigateBack()},goToMoviePage:function(t){this.btnHandlerStats(t);var e=this.data.movieId;e&&setTimeout((function(){wx.redirectTo({url:"/pages/vod/detail/index?movieId="+e})}),800)},fetchPackageResult:function(){var t=this,e=this.options.disOrderId,n="/pages/vod/invite/index?orderId="+e,o=i.$location;return this.loading(!0),i.request().get("/market/share/bonus/order/detail.json").header({token:i.$user.token}).query({orderId:e,channelId:i.channelId,nickName:i.$user.wxUserInfo.userInfo.nickName,avatarUrl:i.$user.wxUserInfo.userInfo.avatarUrl,ci:o.city?o.city.id:1}).host("api").ta().end((function(e,o){var i=o.body;t.loading(!1),i.success?i.data.needReload?t.setData({title:"红包生成中...",iconType:"waiting",btnText:"刷新结果",btnHandler:"fetchPackageResult"}):i.data.bonusId&&(t.setData({title:"支付成功",iconType:"success",btnText:"刷新结果",btnHandler:"fetchPackageResult"}),setTimeout((function(){wx.redirectTo({url:n})}),800)):t.toast(i.errMsg)})).catch((function(){t.toast("网络错误，请重试")}))},btnHandlerStats:function(t){t&&t.currentTarget&&this.stats("b_movie_jw0qc0se_mc",{order_id:this.options.disOrderId,status:this.data.status||""})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/order-result.js'});require("pages/goods/order-result.js");