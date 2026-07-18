$gwx11_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_11 || [];
function gz$gwx11_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'ruleUrl']])
Z([3,'detail-panel flex-column'])
Z([[2,'=='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,4]])
Z([[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'reward']])
Z([[2,'!='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_11=true;
var x=['./pages/video_channel/index/components/invite-friend/invite-friend.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_11_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var fCC=_v()
_(oBC,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
}
var cDC=_n('view')
_rz(z,cDC,'class',2,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,3,e,s,gg)){hEC.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){hEC.wxVkey=2
var oFC=_v()
_(hEC,oFC)
if(_oz(z,5,e,s,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
}
hEC.wxXCkey=1
_(oBC,cDC)
fCC.wxXCkey=1
}
oBC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = [$gwx11_XC_11, './pages/video_channel/index/components/invite-friend/invite-friend.wxml'];else __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = $gwx11_XC_11( './pages/video_channel/index/components/invite-friend/invite-friend.wxml' );
	;__wxRoute = "pages/video_channel/index/components/invite-friend/invite-friend";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/invite-friend/invite-friend.js";define("pages/video_channel/index/components/invite-friend/invite-friend.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component.js"),i=require("../../../../../common/utils"),e=require("../../../common/object.js"),n=require("../../../../../common/navigator.js"),a=require("../../../common/log");new t.JDComponent({properties:{inviteStatus:{type:Number,value:0,observer:function(t){t&&this.initBasic()}},inviteInfo:{type:Object,value:{inviteId:"",videoName:"京东JD.COM",assistList:[],rewardInfo:{reward:0,rewardType:0,productPic:"",productName:""}}},activityId:{type:String,value:""},videoId:{type:String,value:""},ruleUrl:{type:String,value:""}},data:{lastAssitLens:1,avatarList:[]},created:function(){this.drawReward=(0,i.throttle)(this.drawReward,2e3),this.triggerEventFun=(0,i.debounce)(this.triggerEventFun,200)},methods:{onClickRule:function(t){this.data.ruleUrl&&(0,n.goto)(this.data.ruleUrl)},triggerEventFun:function(t,i,e){this.triggerEvent(t,i,e)},showToast:function(t){wx.showToast({title:t,icon:"none",duration:3e3})},onDrawTap:function(){this.drawReward()},dispatchEvent:function(t){this.triggerEventFun("tapstatus",{status:t,type:"bubblePush"})},drawReward:function(){this.dispatchEvent(1)},onClickMyReward:function(){this.dispatchEvent(2)},onShareInfo:function(t){var i=this.data,e=i.videoId,n=void 0===e?"":e,s=i.activityId,o=void 0===s?"":s,r=i.inviteInfo,d=void 0===r?{}:r;try{a.ZwReport.click({event:t,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_share",eparam:{type:d.rewardInfo.rewardType||"-100",contentid:n||"-100",activityid:o||"-100"}})}catch(t){}},addPlusIcon:function(t){for(var i={isAdd:!0,headPicUrl:"https://img12.360buyimg.com/imagetools/jfs/t1/170066/3/22748/1699/6155657dE8d204e3c/7b3fcc416831783d.png",nickName:"待邀请"},e=[],n=0;n<t;n++)e.push(i);return e},initBasic:function(){if((0,e.isObjectNotNull)(this.properties.inviteInfo)){var t=this.properties.inviteInfo,i=t.assistList,n=void 0===i?[]:i,a=t.assistNum,s=void 0===a?0:a,o=t.completeAssistNum,r=void 0===o?0:o,d=t.completionFlag,c=void 0!==d&&d,u=t.lotteryFlag,v=void 0!==u&&u,l=[],h=Math.ceil(s-r);n&&n.length?(l=l.concat(n),h>0?l=l.concat(this.addPlusIcon(h)):0!=h||v||c||(h=1,l=l.concat(this.addPlusIcon(1)))):l=this.addPlusIcon(+s),this.setData({lastAssitLens:h,avatarList:l})}else this.setData({inviteStatus:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/invite-friend/invite-friend.js'});require("pages/video_channel/index/components/invite-friend/invite-friend.js");