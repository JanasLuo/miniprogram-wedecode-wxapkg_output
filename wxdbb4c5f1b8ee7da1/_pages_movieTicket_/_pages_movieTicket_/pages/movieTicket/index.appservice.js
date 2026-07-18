$gwx37_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_0 || [];
function gz$gwx37_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie-ticket-container'])
Z([[6],[[7],[3,'danmuList']],[3,'length']])
Z([[6],[[7],[3,'comingList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_0=true;
var x=['./pages/movieTicket/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_0_1()
var oB=e_[x[0]].j
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
_ic(x[1],e_,x[0],e,s,r,gg);
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movieTicket/index.wxml'] = [$gwx37_XC_0, './pages/movieTicket/index.wxml'];else __wxAppCode__['pages/movieTicket/index.wxml'] = $gwx37_XC_0( './pages/movieTicket/index.wxml' );
	;__wxRoute = "pages/movieTicket/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movieTicket/index.js";define("pages/movieTicket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function o(i,a){try{var r=e[i](a),c=r.value}catch(t){return void n(t)}if(!r.done)return Promise.resolve(c).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(c)}("next")}))}}var e,n=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],o=!0,i=!1,a=void 0;try{for(var r,c=t[Symbol.iterator]();!(o=(r=c.next()).done)&&(n.push(r.value),!e||n.length!==e);o=!0);}catch(t){i=!0,a=t}finally{try{!o&&c.return&&c.return()}finally{if(i)throw a}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},o=require("./_constant"),i=require("../../scripts/utils"),a=(e=i)&&e.__esModule?e:{default:e},r=["yjHCfwmqC-RFHylS8yoLVk--mrKmA-ze02bHQOQD1F8","BxAXSu1hjap7-UzixE_bo3V-lah0Wz6ATTGAmXg4Ph8"],c=getApp();c.MoviePage({val_cid:"c_movie_ywj5umvt",data:{comingList:[],danmuList:[],btn_icon:o.BTN_ICON,enableClick:!1,totalCount:0,totalFormat:""},onShow:function(){var t=this;c.checkLogin({success:function(){t.getCommingMovie(),t.getTotalCount(),t.querySubscribeCount()},fail:function(){c.goto(-1)}}),this.handerDanmu()},handerDanmu:function(){var t=o.DANMU_LIST.map((function(t){return t.name.length>5&&(t.name=t.name.substring(0,5)+"..."),t}));this.setData({danmuList:t})},getCommingMovie:function(){var t=this;this.loading(!0),c.request().get("/mmdb/movie/v1/list/wish/order/coming.json").query({ci:c.getPropSafely("$location.city.id",c,0),limit:9999,offset:0,channelId:c.channelId}).header({token:c.$user.token,"content-type":"application/json"}).host("api").end().then((function(t){return t.body.data})).then((function(e){t.loading(!1),e.coming.map((function(t){t.img=c.img(t.img,170,230);var e=t.comingTitle.replace(" ","").split("周")[0];return t.date=e,t})),t.setData({comingList:e.coming})})).catch((function(e){t.loading(!1)}))},getTotalCount:function(){var t=this;this.loading(!0),c.request().get("/media/activity/common/count/total.json").host("api").query({sourceId:5,key:"2020001"}).header({token:c.$user.token,"content-type":"application/x-www-form-urlencoded"}).end().then((function(t){return t.body})).then((function(e){if(e.success){var n=a.default.formatNumber(e.data);t.setData({totalCount:e.data,totalFormat:n})}t.loading(!1)})).catch((function(e){t.loading(!1)}))},increaseCount:function(){var t=this;c.request().post("/media/activity/common/count/increase.json").host("api").send({sourceId:5,key:"2020001"}).header({token:c.$user.token,"content-type":"application/x-www-form-urlencoded"}).end().then((function(t){return t.body})).then((function(e){var n=t.data.totalCount,o=a.default.formatNumber(n+9);t.setData({totalFormat:o,totalCount:n+9})})).catch((function(e){t.reportError(e)}))},changeStatus:function(){this.data.enableClick?(this.subscribeMessage(),this.stats("b_movie_jcoexqaq_mc")):(this.toast("已订阅，坐等观影券~"),this.stats("b_movie_uy2i9xf7_mc"))},goMovieDetail:function(t){var e=t.currentTarget.dataset.id;c.goto("/pages/movie/movie?movieId="+e)},goCinemaPage:function(){c.goto("/pages/cinema/index"),c.$cinema_activeTab=3},onShareAppMessage:function(t){return{path:"pages/movie/index?"+c.shareParams({redirect:"/pages/movieTicket/index"}),title:"发红包马上告诉你，速来订阅>>",imageUrl:"https://p0.meituan.net/scarlett/311bce2ce0d77e9f7264fed3d0602c7f64340.jpg"}},querySubscribeCount:function(){var e=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:Promise.all([e.querySubscribeRelation({templateId:r[0],biz:"other",scene:""}),e.querySubscribeRelation({templateId:r[1],biz:"other",scene:""})]).then((function(t){var o=!1,i=n(t,2),a=i[0],r=i[1];a.success&&r.success&&(0===a.model.count||0===r.model.count)&&(o=!0),e.setData({enableClick:o}),e.stats("view",o?"b_movie_jcoexqaq_mv":"b_movie_uy2i9xf7_mv")}));case 1:case"end":return t.stop()}}),t,e)})))()},subscribeMessage:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"movie_ticket",biz:"other",scene:"",isShowGuide:!0,isShowReOpenGuide:!0,guideText:"设置提醒，不错过任何优惠"}).catch((function(t){return t}));case 2:(n=t.sent).success?e.getAlwaysSubscribe("module").then((function(t){if(t&&t.mainSwitch){var o=[],i=[],a=!1;r.map((function(e){t[e]&&(1===t[e]?o.push(e):2===t[e]&&i.push(e),a=!0)})),!a&&n.oneMoreAccept||a&&n.successTpls.length>o.length||a&&2===o.length?(e.increaseCount(),e.stats("view","b_movie_uy2i9xf7_mv"),e.toast("订阅成功")):a||n.oneMoreAccept?i.length&&e.showSubscribeMessageGuide(1,"您需要开启订阅设置，才可接受消息哦！",!1):e.toast("订阅失败"),e.querySubscribeCount()}})).catch((function(t){e.toast("订阅失败")})):n.errCode&&20004===n.errCode&&e.toast("订阅失败");case 4:case"end":return t.stop()}}),t,e)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/movieTicket/index.js'});require("pages/movieTicket/index.js");