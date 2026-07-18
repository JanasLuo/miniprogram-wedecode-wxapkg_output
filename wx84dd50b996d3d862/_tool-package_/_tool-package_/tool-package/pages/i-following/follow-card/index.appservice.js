$gwx10_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_52 || [];
function gz$gwx10_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toPageEditor'])
Z([3,'i-itembox'])
Z([[7],[3,'item']])
Z([3,'i-info'])
Z([[6],[[7],[3,'item']],[3,'levelicon']])
Z([[6],[[7],[3,'item']],[3,'identitytype']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_52=true;
var x=['./tool-package/pages/i-following/follow-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_52_1()
var oNP=_mz(z,'view',['bindtap',0,'class',1,'data-item',1],[],e,s,gg)
var cOP=_n('view')
_rz(z,cOP,'class',3,e,s,gg)
var oPP=_v()
_(cOP,oPP)
if(_oz(z,4,e,s,gg)){oPP.wxVkey=1
}
var lQP=_v()
_(cOP,lQP)
if(_oz(z,5,e,s,gg)){lQP.wxVkey=1
}
oPP.wxXCkey=1
lQP.wxXCkey=1
_(oNP,cOP)
_(r,oNP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-following/follow-card/index.wxml'] = [$gwx10_XC_52, './tool-package/pages/i-following/follow-card/index.wxml'];else __wxAppCode__['tool-package/pages/i-following/follow-card/index.wxml'] = $gwx10_XC_52( './tool-package/pages/i-following/follow-card/index.wxml' );
	;__wxRoute = "tool-package/pages/i-following/follow-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-following/follow-card/index.js";define("tool-package/pages/i-following/follow-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../../utils/debounce.js")),n=require("../../../../service/follow.js"),a=i(require("../../../../requests/request"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{item:Object},data:{},pageLifetimes:{show:function(){var r=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!r.backRefershStatus){e.next=5;break}return e.next=3,(0,n.followQueryStatus)(r.data.item.memberid);case 3:e.sent,r.backRefershStatus=!1;case 5:case"end":return e.stop()}}),t)})))()}},methods:{toPageEditor:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,i,o,c,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=r.currentTarget.dataset.item,i=n.authorid,o=n.memberid,c=n.identitytype,s=!1,u="",![0,37].includes(c)){e.next=10;break}return e.next=6,a.default.userInfoBatch({data:{source:"attention_list",userIds:o}});case 6:e.sent.result.length?(s=!0,u="/factory-package/pages/brandhome/index?openfrom=myfollow&brandUserId=".concat(o)):u="/tool-package/pages/editor/index?authorid=".concat(i,"&memberid=").concat(o,"&identitytype=").concat(c),e.next=11;break;case 10:u="/tool-package/pages/editor/index?authorid=".concat(i,"&memberid=").concat(o,"&identitytype=").concat(c);case 11:wx.navigateTo({url:u}),this.backRefershStatus=!0,s&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_my_following_brandhome_click",{brandUserId:o});case 14:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),300),cancelFollowClick:(0,r.default)((function(e){var t=this;wx.showModal({title:"是否取消关注",success:function(r){r.confirm&&t.handleFollowInfo(e,2)}})}),300),confirmFollowClick:(0,r.default)((function(e){this.handleFollowInfo(e,1)}),300),handleFollowInfo:function(r,a){var i=this;return t(e().mark((function t(){var o,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=r.currentTarget.dataset.item,e.next=3,(0,n.followAction)(a,o.memberid);case 3:c=e.sent,s={bizId:0,bizType:0,authorId:o.authorid,memberId:o.memberid,identityType:o.identitytype},1===a&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_follow_author_click",s),2===a&&(c||i.triggerEvent("unfollow",o.memberid),getApp().AH_STAT.Event.stat("evt","click","auto_cancel_mini_cancel_author_click",s));case 7:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/i-following/follow-card/index.js'});require("tool-package/pages/i-following/follow-card/index.js");