$gwx48_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_1 || [];
function gz$gwx48_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'nullDate']]])
Z([3,'activity'])
Z([a,[3,'background-color: '],[[6],[[7],[3,'activityList']],[3,'color']]])
Z([[2,'&&'],[[6],[[7],[3,'activityList']],[3,'movie_id']],[[7],[3,'movie']]])
Z([[9],[[9],[[8],'movie',[[7],[3,'movie']]],[[8],'isUnWish',[[7],[3,'isUnWish']]]],[[8],'btn_status',[[7],[3,'btn_status']]]])
Z([3,'b_movie_crd7c9wg_mc'])
Z([[9],[[9],[[8],'group_activity_id',[[7],[3,'group_activity_id']]],[[8],'goods_id',[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'goods_id']]]],[[8],'activity_id',[[6],[[6],[[6],[[7],[3,'activityList']],[3,'goods']],[[7],[3,'current']]],[3,'activity_id']]]])
Z([3,'b_movie_crd7c9wg_mv'])
Z([3,'movieCard'])
Z([[7],[3,'showDialog']])
Z([[8],'dialogInfo',[[7],[3,'dialogInfo']]])
Z([3,'buttonDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_1=true;
var x=['./pages/movie-group/list/index.wxml','../template/_movie-card.wxml','../template/_button-dialog.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_1_1()
var oBB=e_[x[0]].i
var lCB=e_[x[0]].j
_ai(oBB,x[1],e_,x[0],1,1)
_ai(oBB,x[2],e_,x[0],1,45)
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
var oHB=_v()
_(eFB,oHB)
var xIB=_oz(z,8,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],1,3864)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,9,e,s,gg)){bGB.wxVkey=1
var cLB=_v()
_(bGB,cLB)
var hMB=_oz(z,11,e,s,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],1,4298)
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(aDB,tEB)
}
else{aDB.wxVkey=2
}
_ic(x[3],e_,x[0],e,s,r,gg);
aDB.wxXCkey=1
oBB.pop()
oBB.pop()
lCB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie-group/list/index.wxml'] = [$gwx48_XC_1, './pages/movie-group/list/index.wxml'];else __wxAppCode__['pages/movie-group/list/index.wxml'] = $gwx48_XC_1( './pages/movie-group/list/index.wxml' );
	;__wxRoute = "pages/movie-group/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie-group/list/index.js";define("pages/movie-group/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function i(t){return function(){var i=t.apply(this,arguments);return new Promise((function(t,e){return function a(r,n){try{var s=i[r](n),o=s.value}catch(t){return void e(t)}if(!s.done)return Promise.resolve(o).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(o)}("next")}))}}var e=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var e=[],a=!0,r=!1,n=void 0;try{for(var s,o=t[Symbol.iterator]();!(a=(s=o.next()).done)&&(e.push(s.value),!i||e.length!==i);a=!0);}catch(t){r=!0,n=t}finally{try{!a&&o.return&&o.return()}finally{if(r)throw n}}return e}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t},r=require("../../../scripts/movie"),n=require("../_constant"),s=t(require("../scripts/group-request")),o=t(require("../../../scripts/md5")),c=t(require("../_utils")),u=getApp();u.MoviePage({val_cid:"c_movie_3kak1gio",data:{myCount:0,group_id:123,current:0,activityList:[],nullDate:!1,showDialog:!1,timer:[],countdown:[]},onLoad:function(t){this.setData(a({},t,{shareInfo:{description:["来拼团吧"],path:"/pages/movie-group/list/index?group_activity_id="+t.group_activity_id}})),!this.data.nullDate&&t.group_activity_id?this.initData():this.setData({nullDate:!0})},onShow:function(){this.initData()},onUnload:function(){this.timer&&clearInterval(this.timer)},initData:function(){this.fetchList()},checkCurrent:function(t,i){var e=i;return t[e]?5===t[e].button_status?this.checkCurrent(t,e+1):e:e-1},fetchList:function(){var t=this,i=this.data.group_activity_id,e=this.data.current;s.default.getActivityList(i).then((function(i){if(2!==i.status){var a=i;t.getBtnStatus(a.goods),e=t.checkCurrent(a.goods,e),t.setData({activityList:a,movieId:a.movie_id,current:e,shareInfo:{description:[a.share_title],pic:a.share_image}},(function(){t.loadMovie()}))}else t.setData({nullDate:!0})})).catch((function(i){t.reportError(i),t.setData({nullDate:!0})}))},getBtnStatus:function(t){var i=this,e=this.data,a=e.countdown,r=e.timer;t.map((function(t,e){if(1===t.button_status){i.loading(!0),a[e]=!0;var n=t.goods_online_start_time-(new Date).getTime()/1e3;r[e]&&clearInterval(r[e]),r[e]=setInterval((function(){a[e]=i.calculTime(n),n-=1,i.setData({countdown:a},(function(){if(i.loading(!1),n<0){var t=i.data.activityList;t.goods[e].button_status=2,i.setData({activityList:t}),clearInterval(r[e])}}))}),1e3)}}))},calculTime:function(t){var i=Math.floor(t%60),e=Math.floor(t/60%60),a=Math.floor(t/60/60),r=Math.floor(a/24),n="活动开启";return r>=1?n=r+"天":(i<10&&(i="0"+i),e<10&&(e="0"+e),a<10&&(a="0"+a),n=a+":"+e+":"+i),n},startGroup:function(){var t=this;return i(regeneratorRuntime.mark((function i(){var a,r,d,h,v,f,l,g,p,_,m,y;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(u.checkLogin({success:function(){t.fetchList()}}),a=t.data,r=a.current,d=a.group_activity_id,h=a.movieId,v=a.isStart,f=void 0!==v&&v,l=t.data.activityList,g=l.goods[r],p=g.button_status,_=g.activity_id,m=void 0===_?"":_,y=g.goods_id,!f){i.next=6;break}return i.abrupt("return");case 6:if(t.setData({isStart:!0}),3!==p){i.next=12;break}u.goto("/pages/movie-group/detail/index?goods_id="+y+"&activity_id="+m+"&movieId="+h+"&group_activity_id="+d),t.setData({isStart:!1}),i.next=16;break;case 12:return t.loading(!0),i.next=15,t.subscribeMessage(y);case 15:u.riskWrapper((function(i){var a=e(i,3),v=a[0],f=a[1],g=a[2];f.uuid=u.$uuidV2;var p=u.$user.token,_=u.$user.openId,m=u.$uuidV2,b=u.clientType||"",D=u.getPropSafely("$location.city.id",u,0),w=u.version,I=u.isIphone?"iphone":"android",L=Date.parse(new Date)/1e3,x=c.default.stringConcat(JSON.stringify(f),_,p,L,y);x=(0,o.default)(x);var S={token:p,openId:_,code:v.code,uuid:m,deviceInfoByQQ:f,sign:x,time_stamp:L,clientType:b,cityId:D,wechatFingerprint:g,version:w,utmMedium:I};s.default.startGroup({goods_id:y,group_activity_id:d},S).then((function(i){t.loading(!1),i.sub?51102===i.sub||51103===i.sub||51104===i.sub||51203===i.sub?(t.toast(i.msg),l.goods[r].button_status=n.START_GOODS_ERR[i.sub],t.setData({activityList:l,current:r})):40004===i.sub?t.toast("操作频繁，请稍后再试"):(t.toast(i.msg),t.setData({noDescribe:!0})):(t.setData({activity_id:i.activity_id}),u.goto("/pages/movie-group/detail/index?goods_id="+y+"&activity_id="+i.activity_id+"&movieId="+h+"&group_activity_id="+d),t.fetchList()),t.setData({isStart:!1})})).catch((function(i){t.toast(i.msg),t.reportError(i),t.fetchList()}))}));case 16:case"end":return i.stop()}}),i,t)})))()},closeDialog:function(){this.setData({showDialog:!1})},onShareAppMessage:function(){var t=this.data,i=t.shareInfo,e=t.group_activity_id,a=i.description,r=i.pic;return{title:a[0],path:"/pages/movie-group/list/index?group_activity_id="+e,imageUrl:r}},changeTab:function(t){var i=t.detail.current;this.setData({current:i})},changeCurrent:function(t){var i=this.data,e=i.current,a=i.activityList,r=t.target.dataset.changetype;0===Number(r)?e>0&&this.setData({current:e-1}):1===Number(r)&&e<a.goods.length-1&&this.setData({current:e+1})},loadMovie:function(){var t=this,i=this.data.movieId;i?(0,r.movie)(i).then((function(e){var a=e.wishst,r=e.showst,n=t.data.activityList,s=!a,o="";n&&n.pre_sell_status&&(o=[3,4].includes(r)?r:""),t.setData({movieId:i,movie:e,isUnWish:s,btn_status:o})})):this.setData({btn_status:0})},cancelWishTap:function(){this.cancelToast()},wishTap:function(){this.wish()},wish:function(){var t=this,i=this.data,e=i.movieId,a=i.group_activity_id,n=i.activityList,s=i.current,o=n.goods[s].goods_id;this.stats("b_movie_crd7c9wg_mc",{group_activity_id:a,movie_id:e}),e&&u.checkLogin({success:function(){t.subscribeMessage(o),(0,r.movieWish)({method:"post",movieId:e,bid:"b_movie_couponwant_mc"}).then((function(i){i.data.id>0&&t.setData({isUnWish:!1})})).catch((function(i){return t.reportError(i)}))}})},wishAndSubscribe:function(){this.wish()},cancelToast:function(){wx.hideToast(),this.toast("您已标记过想看")},subscribeMessage:function(t){var e=this;return i(regeneratorRuntime.mark((function i(){var a;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!e.data.noDescribe){i.next=3;break}return i.abrupt("return");case 3:return i.next=5,e.requestSubscribeMessage({tplKey:"purchase_detail_guest",biz:e.SM_BIZ_ENUM.BARGAIN,scene:[t,"",""]}).catch((function(t){e.reportError(t)}));case 5:(a=i.sent)&&a.success&&a.allAccept&&u.set("movie-group-"+t,!0,{expires:86400});case 7:case"end":return i.stop()}}),i,e)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/movie-group/list/index.js'});require("pages/movie-group/list/index.js");