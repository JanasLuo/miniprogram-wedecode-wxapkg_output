$gwx17_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_43 || [];
function gz$gwx17_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'mode']],[1,'progress']])
Z([[2,'=='],[[7],[3,'mode']],[1,'success']])
Z([[2,'=='],[[7],[3,'mode']],[1,'choose']])
Z([3,'picture-layer'])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[6],[[7],[3,'imgUrls']],[3,'length']]])
Z([[7],[3,'imgUrls']])
Z([3,'imgUrls'])
Z([3,'tapModifyOption'])
Z([a,[3,'modify-option '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]]],[[2,'>='],[[7],[3,'selectedCount']],[1,5]]],[1,'disable'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'picid']])
Z([[2,'!'],[[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]]])
Z([[6],[[7],[3,'modifyImgSet']],[[6],[[7],[3,'item']],[3,'picid']]])
Z([[2,'&&'],[[7],[3,'imgUrls']],[[2,'!'],[[6],[[7],[3,'imgUrls']],[3,'length']]]])
Z([3,'modal'])
Z([3,'onAuthChanged'])
Z([3,'showUserinfoMask'])
Z([3,'设置您的头像昵称，以生成分享图片'])
Z([[7],[3,'showUserInfoModal']])
Z([3,'生成分享图'])
Z([3,'handleConfirmtap'])
Z([3,'设置你的头像昵称，以生成分享图片'])
Z([3,'./images/interline.png'])
Z([3,'userMask'])
Z([3,'途迹'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_43=true;
var x=['./modules/trails/pages/share/drawshareimage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_43_1()
var oRO=_v()
_(r,oRO)
if(_oz(z,0,e,s,gg)){oRO.wxVkey=1
}
var fSO=_v()
_(r,fSO)
if(_oz(z,1,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(r,cTO)
if(_oz(z,2,e,s,gg)){cTO.wxVkey=1
var hUO=_n('view')
_rz(z,hUO,'class',3,e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,4,e,s,gg)){oVO.wxVkey=1
var oXO=_v()
_(oVO,oXO)
var lYO=function(t1O,aZO,e2O,gg){
var o4O=_mz(z,'view',['catchtap',7,'class',1,'data-picid',2],[],t1O,aZO,gg)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,10,t1O,aZO,gg)){x5O.wxVkey=1
}
var o6O=_v()
_(o4O,o6O)
if(_oz(z,11,t1O,aZO,gg)){o6O.wxVkey=1
}
x5O.wxXCkey=1
o6O.wxXCkey=1
_(e2O,o4O)
return e2O
}
oXO.wxXCkey=2
_2z(z,5,lYO,e,s,gg,oXO,'item','index','imgUrls')
}
var cWO=_v()
_(hUO,cWO)
if(_oz(z,12,e,s,gg)){cWO.wxVkey=1
}
oVO.wxXCkey=1
cWO.wxXCkey=1
_(cTO,hUO)
}
var f7O=_n('modal')
_rz(z,f7O,'id',13,e,s,gg)
_(r,f7O)
var c8O=_mz(z,'tms-auth-userinfo',['bind:auth-changed',14,'bind:showMask',1,'desc',2,'showUserInfoModal',3,'title',4],[],e,s,gg)
_(r,c8O)
var h9O=_mz(z,'userinfo-mask',['bind:confirmTap',19,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,h9O)
oRO.wxXCkey=1
fSO.wxXCkey=1
cTO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = [$gwx17_XC_43, './modules/trails/pages/share/drawshareimage.wxml'];else __wxAppCode__['modules/trails/pages/share/drawshareimage.wxml'] = $gwx17_XC_43( './modules/trails/pages/share/drawshareimage.wxml' );
	;__wxRoute = "modules/trails/pages/share/drawshareimage";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/share/drawshareimage.js";define("modules/trails/pages/share/drawshareimage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=d(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../@babel/runtime/helpers/defineProperty"),n=d(require("../../../../dry/authManager/index")),i=d(require("../../TrailsModel")),s=d(require("../../Canvas2Img")),o=d(require("../../ProgressBar")),c=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=h();if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}a.default=e,t&&t.set(e,a);return a}(require("../../shareImageContext")),u=d(require("../../tooltip"));function h(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return h=function(){return e},e}function d(e){return e&&e.__esModule?e:{default:e}}var m={title:"加载失败",image:"https://static.img.tai.qq.com/mp/trails/fail.png"},l=getApp();Page({data:{enableGetUserprofile:l.globalData.enableGetUserprofile,currentLayer:"travel",sid:"",imgUrls:null,imgTempFile:{},preImgLoad:!0,progress:0,controls:[],shareImageTempPath:"",mode:"",modifyImgSet:{},selectedCount:0,canvasWidth:375,canvasHeight:2262},onLoad:function(e){var t=this,a=e.wecarId;this.wecarId=a;for(var n=getCurrentPages(),s=n[n.length-2],o=s.data.imgUrls,c={},u=0,h=0;h<5;h+=1){var d=o[h];d&&(c[d.picid]=!0,u+=1)}this.setData({sid:s.data.sid,mode:o.length?"choose":"",imgUrls:o,trailsContent:s.data.content,modifyImgSet:c,selectedCount:u}),s.fetchTempFile((function(e,a){t.setData(r({},"imgTempFile.".concat(e),a))})),this.BOOK=new i.default,o.length||this.confirmPictureSelected()},subStr:function(e){return e.substr(0,18)},calcName:function(e){var t=e.v2CarLogoImg;t=t||"https://3gimg.qq.com/pcmap/tx_mycar/icon/default_car_logo.png?v=1";var a=e.brandName||"",r=e.seriesName||"";return a||r||(a="我的爱车"),{carLogo:t,brandName:a,seriesName:r}},drawShareImage:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this.data.sid,n=this.data.trailsContent,u=this.userInfo.avatarUrl||"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png",h=this.userInfo.nickName,d=this.pictureSelected,m=1082+236*(d=d.length>5?d.slice(0,5):d).length;this.SHARE_CANVAS=new s.default({id:"share-image-canvas",width:this.data.canvasWidth,height:this.data.canvasHeight,saveHeight:m}),this.CUT_CANVAS=this.CUT_CANVAS||new s.default({id:"picture-cut-canvas"});var l=this.calcName(t),g=l.carLogo,p=l.brandName,f=l.seriesName,v={avatarCover:"https://static.img.tai.qq.com/mp/trails/hp-cover.png",nickName:this.subStr(h),date_time:n.render_date.substr(5),distence:n.distance,time:n.total_time,maxSpeed:n.speed_max,speed:n.speed_ave,tripName:this.subStr(n.tripName),begin_addr:this.subStr(n.begin_addr),begin_time:n.begin_time,end_addr:this.subStr(n.end_addr),end_time:n.end_time,brandName:p,seriesName:f},w="https://3gimg.qq.com/pcmap/tx_mycar/icon/",b="normalStyle",P="".concat(w,"book_share_normal.png"),I=v.end_time-v.begin_time;v.distence<300&&(I>=10800?(b="timeStyle",P=null):v.maxSpeed>=130?(b="maxSpeedStyle",P="".concat(w,"book_share_speedmax.png")):v.speed>=80&&(b="speedStyle",P="".concat(w,"book_share_speed.png"))),v.shareFeatureType=b;var S=new o.default;S.run(50,(function(t){e.setData({progress:t})})),Promise.all([this.BOOK.getPicture("avatarUrl",u),this.BOOK.getShareMap({sid:r,index:this.pictureIndex.join("."),width:750,height:625}),this.BOOK.getShareQRCode({scene:"share::".concat(r),width:288}),/^\.\.\/\.\.\/img/gi.test(g)?Promise.resolve({tempFilePath:g}):this.BOOK.getPicture(g,g),P?this.BOOK.getPicture(P,P):Promise.resolve({tempFilePath:""})]).then((function(t){return S.run(80,(function(t){e.setData({progress:t})})),v.avatar=t[0].tempFilePath,v.mapPath=t[1].path,v.qrcode=t[2].path,v.carLogo=t[3].tempFilePath,v.shareFeatureImg=t[4].tempFilePath,d.length?Promise.all(d.map((function(t){return e.BOOK.getPicture(t.picid,t.url)}))):Promise.resolve([])})).then((function(t){var r=new Promise((function(e){wx.getImageInfo({src:v.carLogo,success:function(t){var a=t.width,r=t.height;v.carLogoWidth=a,v.carLogoHeight=r,e(v)},fail:e})}));if(S.run(90,(function(t){e.setData({progress:t})})),!d.length)return r;var n={};return t.forEach((function(e){n[e.picid]=e.tempFilePath})),d.forEach((function(e,t){Object.assign(e,{tempFilePath:n[e.picid],index:t+1})})),Promise.all([r].concat(a(d.map((function(e){return new Promise((function(t,a){wx.getImageInfo({src:e.tempFilePath,success:function(a){Object.assign(e,{width:a.width,height:a.height}),t(e)},fail:a})}))})))))})).then((function(){return S.run(95,(function(t){e.setData({progress:t})})),d.length?Promise.all(d.map((function(e){return new Promise((function(t,a){i.default.getUserAddress({longitude:e.longitude,latitude:e.latitude}).then((function(a){Object.assign(e,{location:{address:a.addr}}),t(e)}),(function(e){120!==e.status&&a(e)}))}))}))):Promise.resolve([])})).then((function(t){if(!d.length)return Promise.resolve([]);return new Promise((function(a){var r=t.sort((function(e){return e.index})),n=0,i=[],s=function(){if(n<r.length){var t=r[n],o=function(t){return e.CUT_CANVAS.compose(c.pictureCut,{path:t.tempFilePath,width:t.width,height:t.height,index:t.index,indexBg:"https://static.img.tai.qq.com/mp/trails/book_sharephoto_small.png",address:e.subStr(t.memory||t.location.address)})}(t);n+=1,o.then((function(a){i.push({path:a.tempFilePath,address:e.subStr(t.memory||t.location.address)}),s()})).catch((function(){s()}))}else a(i)};s()}))})).then((function(t){v.pictures=t,/^ZQEBZ/.test(i.default.getMapKey())&&(v.slogan_name="腾讯出行服务"),e.SHARE_CANVAS.compose(c.series,v).then((function(t){S.run(100,(function(a){e.setData({progress:a}),100===a&&e.onDrawSuccess(t)}))}),(function(t){e.onDrawFail({errLog:t.errMsg})}))})).catch(this.onDrawFail)},onDrawSuccess:function(e){var t=this,a=wx.getSystemInfoSync();wx.getImageInfo({src:e.tempFilePath,success:function(r){var n=a.screenWidth*r.height/r.width;t.setData({mode:"success",preImgLoad:!1,imgWidth:a.screenWidth,imgHeight:n,shareImageTempPath:e.tempFilePath}),t.saveImageToPhotosAlbum()}})},onDrawFail:function(e){var t=e.errLog?e.errLog:m.title;t+=e.err?":".concat(e.err):"",wx.showToast(Object.assign({},m,{title:t})),setTimeout((function(){wx.navigateBack()}),1500)},showActionSheet:function(){var e=this;wx.showActionSheet({itemList:["保存到相册","预览图片"],success:function(t){0===t.tapIndex?e.saveImageToPhotosAlbum():1===t.tapIndex&&e.previewImage()}})},saveImageToPhotosAlbum:function(){var e={filePath:this.data.shareImageTempPath,success:function(){wx.showToast({title:"已保存到相册"})}};n.default.requireAuth([{authName:"writePhotosAlbum",param:e}])},previewImage:function(){wx.previewImage({urls:[this.data.shareImageTempPath]})},changeMode:function(e){var t="string"==typeof e?e:e.currentTarget.dataset.mode;"cancel"!==t?this.setData({mode:t}):wx.navigateBack()},tapModifyOption:function(e){var t=e.currentTarget.dataset.picid,a=this.data.modifyImgSet;if(!(this.data.selectedCount>=5)||a[t]){a[t]=!a[t];var n=Object.keys(a).filter((function(e){return a[e]}));this.setData(r(r({},"modifyImgSet.".concat(t),a[t]),"selectedCount",n.length))}},setPictureSelected:function(){var e=this,t=[],a=[];this.data.imgUrls.forEach((function(r,n){e.data.modifyImgSet[r.picid]&&(t.push(r),a.push(n))})),this.pictureSelected=t,this.pictureIndex=a.length?a:[-1]},confirmPictureSelected:function(){var a=this;return t(e.default.mark((function t(){var r,s,o,c,u,h;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.data.enableGetUserprofile){e.next=4;break}n.default.requireAuth([{authName:"userInfo"}],{showUserInfoAuthModal:function(){a.setData({showUserInfoModal:!0})}}).then((function(e){var t=e[0].userInfo;a.userInfo=t,a.setPictureSelected(),a.setData({mode:"progress"}),i.default.getCurCar(a.wecarId).then(a.drawShareImage,a.drawShareImage)})).catch(a.goBack),e.next=24;break;case 4:return e.next=6,l.tms.createRequest().post("user/getinfo");case 6:if(r=e.sent,s=r.errCode,o=r.resData,c=void 0===o?{}:o,0!==s){e.next=23;break}if(u&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==u&&"https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132"!==u){e.next=14;break}return a.setData({showUserInfoModal:!0}),e.abrupt("return");case 14:u=c.headImgUrl,h=c.nickname,a.userInfo.avatarUrl=u,a.userInfo.nickName=h,a.setPictureSelected(),a.setData({mode:"progress"}),i.default.getCurCar(a.wecarId).then(a.drawShareImage,a.drawShareImage),e.next=24;break;case 23:a.goBack();case 24:case"end":return e.stop()}}),t)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(a){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.detail?r.confirmPictureSelected():r.goBack();case 1:case"end":return e.stop()}}),t)})))()},onAuthChanged:function(e){e.detail.cancel?this.goBack():this.confirmPictureSelected()},goBack:function(){u.default.showModal({content:"您没有打开授权，将返回到上一页",title:"提示",showCancel:!1,confirmColor:"#1569f3",success:function(){wx.navigateBack()}})},tmsAutoReport:!0,tmsReportEvents:[{name:"showActionSheet",type:"bind:tap"},{name:"tapModifyOption",type:"catch:tap"},{name:"changeMode",type:"bind:tap"},{name:"confirmPictureSelected",type:"bind:tap"},{name:"onAuthChanged",type:"bind:auth-changed"},{name:"showUserinfoMask",type:"bind:showMask"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/share/drawshareimage.js'});require("modules/trails/pages/share/drawshareimage.js");