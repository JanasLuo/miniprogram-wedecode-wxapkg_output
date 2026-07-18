$gwx58_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_69 || [];
function gz$gwx58_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_69=true;
var x=['./shangou2/sub-activity-inner/new-user-coupon/components/poster/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_69_1()
var c1JB=_v()
_(r,c1JB)
if(_oz(z,0,e,s,gg)){c1JB.wxVkey=1
}
c1JB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/poster/index.wxml'] = [$gwx58_XC_69, './shangou2/sub-activity-inner/new-user-coupon/components/poster/index.wxml'];else __wxAppCode__['shangou2/sub-activity-inner/new-user-coupon/components/poster/index.wxml'] = $gwx58_XC_69( './shangou2/sub-activity-inner/new-user-coupon/components/poster/index.wxml' );
	;__wxRoute = "shangou2/sub-activity-inner/new-user-coupon/components/poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/sub-activity-inner/new-user-coupon/components/poster/index.js";define("shangou2/sub-activity-inner/new-user-coupon/components/poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("./upload.js"),r=require("../../../../../shangou/adapter/index.js"),i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),o=require("../../../../../shangou/api/index.js").inviteQrcode,n=require("../../../../../shangou/constants.js").NAME;Component({properties:{activityInfo:{type:Object,value:{}},posterData:{type:Object,value:{}},Lxparams:{type:Object,value:{}}},data:{isShowLoading:!1},ready:function(){},methods:{onClickShare:function(){var e=this;try{this.setData({isShowLoading:!0}),setTimeout((function(){e.setData({isShowLoading:!1})}),4e3),this.data.posterData&&this.draw()}catch(e){console.log("错误",e)}},getQrcodeType:function(){return n},getQrcode:function(){var a=this;return t(e().mark((function t(){var r,i,n,s,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,r=a.data.activityInfo.inviteShareInfo,i=r.activityUuid,n=r.teamId,s={activityUuid:i,teamId:n,activityName:"inviteOverBook",from:3,type:a.getQrcodeType(),rule_id:a.data.Lxparams.rule_id,channel_id:a.data.Lxparams.channel_id},e.next=5,o(s);case 5:c=e.sent,d=c.qrcodeUrl,a.qrcodeUrl=d,e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),console.log("======errrrr",e.t0);case 13:case"end":return e.stop()}}),t,null,[[0,10]])})))()},drawImage:function(e,t,a){var r=e.dx,i=void 0===r?0:r,o=e.dy,n=void 0===o?0:o,s=e.dWidth,c=e.dHeight;a.drawImage(t,i,n,s,c)},draw:function(){var e=this;this.createSelectorQuery().select("#invitePoster").fields({node:!0,size:!0}).exec((function(t){var a=t[0].node,r=a.getContext("2d");e.ctx=r,a.width=750,a.height=1334,r.fillStyle="#fff",e.drawImages(a,r)}))},drawImages:function(a,r){var i=this;return t(e().mark((function t(){var o,n,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i.ctx=r,o=i.data.posterData,n=o.avator,s=o.posterBg,e.next=4,i.getQrcode();case 4:c=[{url:i.qrcodeUrl,name:"qrcode"},{url:s,name:"poster-bg"},{url:n,name:"avator"}],i.downloadPromises=[],i.downloadImages(c,a);case 7:case"end":return e.stop()}}),t)})))()},getWidth:function(e,t){var a=0,r=0,i=0;return t.split("").forEach((function(e){"1"===e?i++:"."===e?r++:isNaN(Number(e))&&a++})),26*i+15*r+a*e+(t.length-a-r-i)*e*3/5},drawNickName:function(e){var t=this.data.posterData.nickName;e.fillStyle="#FFF5BC",e.font="24px normal";var a=0;t&&(a=Math.max(e.measureText(t).width,50)),console.log("nickNameWidth",a);e.fillRect(375-a/2,237,a,50);e.beginPath(),e.arc(375-a/2-4,262,25,0,2*Math.PI,!0),e.arc(375+a/2-4,262,25,0,2*Math.PI,!0),e.fillStyle="#FFF5BC",e.fill(),e.fillStyle="#0A0A0A",e.fillText(t,375-a/2+10-4,273)},getLoadImg:function(e,t){var a=null;return e.forEach((function(r,i){var o=r.name;t===o&&(a=e[i])})),a},startDraw:function(e){var t=this,a=this.ctx;if(3===this.downloadPromises.length){var r=this.getLoadImg(this.downloadPromises,"poster-bg").img;a.save();var i=r.height/r.width;this.exportWidth=750,this.exportHeight=750*i,a.drawImage(r,0,0,r.width,r.height,0,0,750,750*i),this.drawNickName(a),a.restore();var o=this.getLoadImg(this.downloadPromises,"avator").img;a.save(),a.beginPath(),a.arc(369,204,48,0,2*Math.PI),a.clip();var n=o.height/o.width;a.drawImage(o,0,0,o.width,o.height,321,154,100,100*n),a.restore();var s=this.getLoadImg(this.downloadPromises,"qrcode").img;a.drawImage(s,0,0,s.width,s.height,245,687,260,260),setTimeout((function(){t.canvasToTempFilePath(e)}),10)}},downloadImages:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1?arguments[1]:void 0;t.forEach((function(t){var r=t.url,i=void 0===r?"":r,o=t.name,n=void 0===o?"":o,s=a.createImage();s.src=i,s.complete?(e.downloadPromises.push({status:"success",img:s,name:n}),e.startDraw(a)):(s.onload=function(){e.downloadPromises.push({status:"success",img:s,name:n}),e.startDraw(a)},s.onerror=function(e){console.log("onerror图爱你下载失败",e)})}))},canvasToTempFilePath:function(e){var t=this;try{i.canvasToTempFilePath({width:this.exportWidth,height:this.exportHeight,destWidth:this.exportWidth,destHeight:this.exportHeight,canvas:e,success:function(e){t.shareImgPath=e.tempFilePath,t.mmpShare(t.shareImgPath)},fail:function(e){console.log("save error: ",e)}},this)}catch(e){console.log(e)}},replaceImagePath:function(e){var t=(0,r.getStore)().getState().wx.system;return"Android"===(/iOS/.test(t)?"iOS":"Android")?e.replace("wdfile://usr","/data/user/0/com.sankuai.meituan/files/cips/common/mtplatform_mmp/assets/hera/app/bafee49867764599/usr"):e},mmpShare:function(i,o){var n=this;return t(e().mark((function t(){var s,c,d,h,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=n.data.posterData.shareTitle,c=(0,r.getStore)().getState(),d=c.user.token,n.setData({isShowLoading:!1}),e.next=5,(0,a.upload)(d,i);case 5:h=e.sent,u={},(u=h&&"string"==typeof h.data?JSON.parse(h.data).data:h.data.data)&&u.originalLink&&mmp.mtShare({channel:"WXTimeline",type:2,imageUrl:u.originalLink,title:s,complete:function(){o&&o()}});case 9:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'shangou2/sub-activity-inner/new-user-coupon/components/poster/index.js'});require("shangou2/sub-activity-inner/new-user-coupon/components/poster/index.js");