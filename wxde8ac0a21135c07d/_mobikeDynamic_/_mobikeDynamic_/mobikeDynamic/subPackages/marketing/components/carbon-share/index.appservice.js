$gwx37_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_22 || [];
function gz$gwx37_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeShareMask'])
Z([a,[3,'carbon-share-wrap '],[[2,'?:'],[[2,'<'],[[7],[3,'winHeight']],[1,667]],[1,'small-screen'],[1,'']]])
Z(z[0])
Z([[7],[3,'showShareChannel']])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_22=true;
var x=['./mobikeDynamic/subPackages/marketing/components/carbon-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_22_1()
var hSQ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oTQ=_mz(z,'popup-new',['bind:onCloseTap',2,'show',1],[],e,s,gg)
_(hSQ,oTQ)
_(r,hSQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/carbon-share/index.wxml'] = [$gwx37_XC_22, './mobikeDynamic/subPackages/marketing/components/carbon-share/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/carbon-share/index.wxml'] = $gwx37_XC_22( './mobikeDynamic/subPackages/marketing/components/carbon-share/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/carbon-share/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/carbon-share/index.js";define("mobikeDynamic/subPackages/marketing/components/carbon-share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,t=require("../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp,i=require("../../../../utils/main"),n=require("../../utils/main"),a=require("../../../../services/main");(0,i.MComponent)({properties:{shareInfo:{type:Object,observer:function(e){if(!i.is.empty(e)){var t=this.data.mixInfo;t[0].num=e.distance||0,t[1].num=e.totalDuration||0,t[2].num=(+e.reduction||0).toFixed(1),this.setData({mixInfo:t}),this.createImg()}}},orderData:Object,bizTypeStr:String},data:{imgData:"",context:{},winHeight:"",shareObj:null,showShareChannel:!1,mixInfo:[{icon:"https://s3plus.meituan.net/static-prod01/com.sankuai.bike.mp.main-files/qcloud/marketing/share-1-d59dcd403b.png",num:0,desc:"里程（公里）",width:34,height:35},{icon:"https://s3plus.meituan.net/static-prod01/com.sankuai.bike.mp.main-files/qcloud/marketing/share-2-30a5242bf7.png",num:0,desc:"耗时（分钟）",width:34,height:35},{icon:"https://s3plus.meituan.net/static-prod01/com.sankuai.bike.mp.main-files/qcloud/marketing/share-3-fbee32fec1.png",num:0,desc:"减碳量（克）",width:28,height:39}]},showLoading:!0,attached:function(){var n,a,o=this;e.showLoading(),this.showLoading=!0,a=(null===(n=t().globalData)||void 0===n?void 0:n.systemInfo)||{},this.setData({winHeight:a.screenHeight}),setTimeout((function(){o.showLoading&&(o.closeLoading(),(0,i.owlCustomReport)("carbon_share_img_timeout"))}),1e4)},methods:{createImg:function(){var t,i=this,n=this,o=this.properties.shareInfo||{};null!==(t=this.createSelectorQuery)&&void 0!==t&&t.call(this)&&this.createSelectorQuery().select("#newCanvas").fields({size:!0,node:!0}).exec((function(t){var r=t[0].node;r.width=750,r.height=1334,i.canvas=r,i.context=r.getContext("2d"),i.context.clearRect(0,0,750,1334),i.loadImg(o.backgroundImg||"https://p0.meituan.net/management/abee2bfbb0e7cdedfe99187ac501fea5412841.jpg").then((function(t){i.context.drawImage(t,0,0),i.drawText(),i.loadImg(o.avatarUrl||"https://p0.meituan.net/travelcube/ee0b2e00d5ea5a0eaf94c5912b1b61312665.png").then((function(t){var o,s,c;for(i.context.drawImage(t,82,110,58,58),o=i.data.mixInfo,s=function(t){i.loadImg(o[t].icon).then((function(e){i.context.drawImage(e,104+218*t,900,o[t].width,o[t].height),i.context.fillStyle="#0e0e0e",i.context.font="35px PingFangSC-Semibold",i.context.fillText(o[t].num,144+218*t,930),i.context.fillStyle="#808080",i.context.font="20px PingFangSC-Regular",i.context.fillText(o[t].desc,100+218*t,966)})).catch((function(){})).finally((function(){2===t&&e.canvasToTempFilePath({canvas:r,success:function(e){var t=(null==e?void 0:e.tempFilePath)||"";(0,a.uploadImg)(t,"/api/v3/upload/image").then((function(e){var t=e[0]||"";n.setData({imageUrl:t})})).catch((function(){n.setData({imageUrl:""})})),n.setData({showShareChannel:!0,imageUrl:(null==e?void 0:e.tempFilePath)||""},(function(){n.closeLoading(),n.shareMaskMVlog()}))},fail:function(){n.closeLoading(),n.closeShareMask()}})}))},c=0;c<3;c++)s(c)}))}))}))},drawText:function(){var e,t,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.context,a=this.properties.shareInfo||{};n.fillStyle="#0e0e0e",n.font="26px PingFangSC-Regular,Arial",n.fillText(a.nickName||"",150,150),a.unlockTime&&n.fillText((0,i.dateFormat)(a.unlockTime,"mm-dd HH:MM"),520,150),e=38,t=1060,n.font="26px PingFangSC-Semibold,Arial",this.drawLine(["本次骑行减污量："],t-6),n.font="24px PingFangSC-Regular,Arial",this.drawLine(["一氧化碳",a.coReduction||0,"毫克"],t+e),this.drawLine(["氮氧化物",a.noReduction||0,"毫克"],t+2*e),this.drawLine(["PM细微颗粒物",a.pmReduction||0,"毫克"],t+3*e)},drawLine:function(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:104,a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:this.context,o=t.reduce((function(e,t,i){return e[i]=0===i?{text:t,left:0}:{text:e[i-1].text+t,left:a.measureText(e[i-1].text||"").width+8*i},e}),[]);for(e=0;e<t.length;e++)/\d/.test(t[e])?a.fillStyle="#17b578":a.fillStyle="#676767",a.fillText(t[e],n+o[e].left,i)},loadImg:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return new Promise((function(i,n){var a=e.canvas.createImage();a.onload=function(){i(a)},a.onerror=function(e){n(e)},a.src=t}))},goShare:function(t){var i,a,o,r=this,s=null===(i=t.currentTarget)||void 0===i||null===(a=i.dataset)||void 0===a?void 0:a.channel;n.ticker.order.mxTrackingLog("MC","b_mobaidanche_pjo6j5sp_mc",{order_id:(null===(o=this.properties.orderData)||void 0===o?void 0:o.orderId)||"",biz_type:this.properties.bizTypeStr,title:{WXSceneSession:"微信",WXTimeline:"朋友圈"}[s]}),e.showLoading(),this.showLoading=!0,this.data.imageUrl?(this.shareImage(s),setTimeout((function(){r.closeLoading(),r.closeShareMask()}),500)):(this.closeLoading(),this.closeShareMask())},shareImage:function(t){e.mtShare&&e.mtShare({type:2,title:"美团",thumbPic:"https://p1.meituan.net/scarlett/131bb5bdabec01cb05f3fbe362ffa6cd7742.jpg",imageUrl:this.data.imageUrl,channel:t,success:function(){},fail:function(){}})},shareMaskMVlog:function(){var e;n.ticker.order.mxTrackingLog("MV","b_mobaidanche_yyhm5bkq_mv",{order_id:(null===(e=this.properties.orderData)||void 0===e?void 0:e.orderId)||"",biz_type:this.properties.bizTypeStr})},closeShareMask:function(){this.triggerEvent("closeShareMask")},closeLoading:function(){e.hideLoading(),this.showLoading=!1}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/carbon-share/index.js'});require("mobikeDynamic/subPackages/marketing/components/carbon-share/index.js");