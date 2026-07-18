$gwx51_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_8 || [];
function gz$gwx51_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-color: #000'])
Z([[7],[3,'customStyle']])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_8=true;
var x=['./pages/playyard/share/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_8_1()
var xGD=e_[x[0]].j
var fID=_mz(z,'custom-navigation',['showBackImage',-1,'backImageStyle',0,'customStyle',1],[],e,s,gg)
_(r,fID)
var oHD=_v()
_(r,oHD)
if(_oz(z,2,e,s,gg)){oHD.wxVkey=1
}
var cJD=_mz(z,'dialog',['customClass',3,'id',1],[],e,s,gg)
_(r,cJD)
_ic(x[1],e_,x[0],e,s,r,gg);
oHD.wxXCkey=1
xGD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/playyard/share/index.wxml'] = [$gwx51_XC_8, './pages/playyard/share/index.wxml'];else __wxAppCode__['pages/playyard/share/index.wxml'] = $gwx51_XC_8( './pages/playyard/share/index.wxml' );
	;__wxRoute = "pages/playyard/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/playyard/share/index.js";define("pages/playyard/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}function t(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),c=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},n=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],n=!0,a=!1,i=void 0;try{for(var o,c=e[Symbol.iterator]();!(n=(o=c.next()).done)&&(r.push(o.value),!t||r.length!==t);n=!0);}catch(e){a=!0,i=e}finally{try{!n&&c.return&&c.return()}finally{if(a)throw i}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=require("../constant/_images"),i=require("./_common"),o=require("../script/_dating-hall"),c=require("../../../scripts/shorturl").long2short,s=getApp(),u=0,m={drawType:"text",textAlign:"left",textBaseline:"top"};s.MoviePage({data:{loading:!0,teamDetail:{},timeIcon:s.img("//obj.pipi.cn/festatic/common/media/1660384188437-share-time.png",28,28),locationIcon:s.img("//obj.pipi.cn/festatic/common/media/1660384192195-share-location.png",28,28),customStyle:"background:url("+s.img("//obj.pipi.cn/festatic/common/media/1660549034125-sp-header.png",750)+") no-repeat bottom;background-size: cover;"},onLoad:function(e){var t=this;this.options=e;var r=e.cityId;Promise.all([this.getTeamDetail(),(0,o.fetchInitiatorInfo)()]).then((function(e){var i=n(e,2),o=i[0],c=i[1]||{},u=c.avatar,m=void 0===u?a.defaultAvatar:u,g=c.nickname;if(g||(g=s.getPropSafely("$user.nickName",s,"")||s.getPropSafely("$user.wxUserInfo.userInfo.nickName",s,"")||"猫眼用户"),!o)throw new Error("获取分享信息失败");t.cityId=r||s.getPropSafely("city.id",s.$location);var h=t.handleTeamDetail(o);t.setData({teamDetail:h,userInfo:{avatar:s.img(m,{w:80,h:80,c:1,e:1}),nickname:g}},(function(){t.getRockImg()}))})).catch((function(e){t.reportError({message:"实景玩乐分享 - 获取信息详情失败",err:e}),t.toast("网络异常，请稍后重试"),setTimeout((function(){wx.navigateBack()}),2e3)}))},getRockImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,n,a,i,o,m;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"正在生成图片",mask:!0}),r=e.data.teamDetail,a=(n=void 0===r?{}:r).teamId,u=0,i=s.$user&&s.$user.userId||"",o="pytype=userShare&inviteUserId="+i+"&teamId="+a,t.next=8,c(o).then((function(e){return e})).catch((function(t){e.reportError({message:"实景玩乐 参数转换失败 "+t.message,err:t})}));case 8:m=t.sent,s.request().get("https://wx.maoyan.com/maoyansh/myshow/ajax/wxapp/qrcode").query({width:120,page:"pages/show/mtentry/home",scene:"cityId="+e.cityId+"&ybs="+m,appId:s.appId}).end().then((function(e){return e.body.data})).then((function(t){return e.generateImage(n,t)})).then((function(t){if(!t)throw new Error("绘制失败");wx.hideLoading(),e.setData({showPageDom:!0,shareImageUrl:t,loading:!1}),e.downloadPromise(t)})).catch((function(t){wx.hideLoading(),e.toast("生成图片失败！请稍后重试！"),setTimeout((function(){wx.navigateBack()}),2e3),e.reportError({message:"playyard 分享图生成失败",err:t})}));case 10:case"end":return t.stop()}}),t,e)})))()},getTeamDetail:function(){var e=(s.$user||{}).token;return s.request().get("/lbentertainment/team/detail.json").host("playyard").query({teamId:this.options.teamId}).header({"content-type":"application/json",token:e}).end().then((function(e){return e.body.data}))},handleTeamDetail:function(e){var t=e.ipPoster;return e.ipPoster=s.img(t,{w:500,h:670,l:0}),e},wxSaveImg:function(){var e=this;wx.authorize({scope:"scope.writePhotosAlbum",success:function(){s.saveImageToPhotosAlbum({filePath:e.saveImg,reportParams:{shareType:6},success:function(t){wx.hideLoading(),e.toast("已保存到你的相册，快去分享吧！"),setTimeout((function(){wx.navigateBack()}),2e3)},fail:function(e){wx.hideLoading()}})},fail:function(t){e.showSettingDialog(),wx.hideLoading()}})},onunload:function(){clearInterval(this.interTimer),this.interTimer=null},saveImage:function(){var e=this;wx.showLoading({title:"正在保存图片...",mask:!0}),this.num=1,this.saveImg?this.wxSaveImg():this.interTimer=setInterval((function(){e.saveImg?(e.wxSaveImg(),clearInterval(e.interTimer),e.interTimer=null):(e.num+=1,e.num>4&&(clearInterval(e.interTimer),e.interTimer=null,e.toast("保存图片失败")))}),1e3)},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},generateImage:function(r,n){var a=this,i=this.createUserInfoArr(),o=i.avatarImgObj,c=i.userInfoTextArr,u=this.createIpInfoArr(r),m=u.ipNameTextObj,g=u.ipPosterImgObj,h=this.createTeamInfoArr(r).teamInfoTextArr,l=this.createQRCodeArr(n),d=l.qrCodeImgArr,f=l.qrCodeCircleArr,p={activityId:"803C73CDAB2C8F16CA48F06FA3E59AF8",activityKey:"N8aeQYfsP9Xp0zFptdArms+MePdruya3",drawData:{width:750,height:1624,imgArr:[this.createBgImage()].concat(e(d),[o,g]),rectArr:[],avatarArr:[],circleArr:[].concat(e(f)),textArr:[].concat(e(c),e(h),[m]),lineArr:[],shapeArr:[]}};return s.request().post("/generateImage").header({"content-type":"application/json"}).proxyhost("rock").send(p).end().then((function(e){return e.body})).then(function(){var e=t(regeneratorRuntime.mark((function e(t){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.success){e.next=2;break}return e.abrupt("return",t.data);case 2:return e.abrupt("return","");case 3:case"end":return e.stop()}}),e,a)})));return function(t){return e.apply(this,arguments)}}())},createBgImage:function(){return{drawType:"image",x:0,y:0,zIndex:1,height:1624,width:750,url:s.img("https://obj.pipi.cn/festatic/common/media/1662019799762-bg-card.png",{w:750,h:1624,c:0})}},createUserInfoArr:function(){var e=this.data.userInfo||{},t=e.avatar,n=e.nickname;/^http/.test(t)||(t="https:"+t);var a={drawType:"image",x:126,y:u+336,zIndex:3,height:80,width:80,borderRadius:40,url:t},i=r({},m,{zIndex:3,color:"#1D0725"}),o=[r({},i,{text:n,x:226,y:u+345,fontFamily:"PingFangSC-Medium",fontSize:30,fontWeight:500}),r({},i,{text:"邀请你一起玩",x:226,y:u+384,fontFamily:"PingFangSC-Regular",fontSize:24,fontWeight:400,color:"rgba(29,7,37, .7)"})];return u+=470,{avatarImgObj:a,userInfoTextArr:o}},createIpInfoArr:function(e){var t=e.ipPoster,n=e.ipName,a={drawType:"image",x:126,y:u,zIndex:3,width:504,height:670,borderRadius:12,url:t};u+=700;var o=(0,i.getContentTextList)(n,250,16),c=o.length>1?o[0].slice(0,-1)+"...":o[0],s=r({},m,{zIndex:3,opacity:.9,fontFamily:"PingFangSC-Medium",fontSize:32,color:"rgba(29,7,37,0.9)",text:c,x:136,y:u,fontWeight:500});return u+=65,{ipPosterImgObj:a,ipNameTextObj:s}},createTeamInfoArr:function(e){var t=e.activityTime,n=e.activityPlace,a=r({},m,{fontWeight:400,opacity:.8,fontFamily:"PingFangSC-Regular",fontSize:26,color:"rgba(71,36,83,0.8)",drawType:"text",zIndex:3,x:180}),o=(0,i.getContentTextList)(n,225,13),c=o.length>1?o[0].slice(0,-1)+"...":o[0],s=[r({},a,{text:t,y:u}),r({},a,{text:c,y:u+46})];return u+=100,{teamInfoTextArr:s}},createQRCodeArr:function(e){var t=[{drawType:"image",x:498,y:u,zIndex:4,height:126,width:126,url:e,borderRadius:64}],r=[{drawType:"circle",x:560,y:u+62,zIndex:3,backgroundColor:"#fff",radius:72}];return u+=168,{qrCodeImgArr:t,qrCodeCircleArr:r}},downloadPromise:function(e){var t=this;return new Promise((function(r,n){/^((http|wxfile):\/\/tmp)/.test(e)?r(e):wx.downloadFile({url:e.replace(/^(http:\/\/)/,"https://"),success:function(e){t.saveImg=e.tempFilePath,r(e.tempFilePath)},fail:function(e){n(e)}})}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/playyard/share/index.js'});require("pages/playyard/share/index.js");