$gwx29_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_0 || [];
function gz$gwx29_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header-container'])
Z([3,'onBlur'])
Z([3,'onConfirm'])
Z([3,'onFocus'])
Z([3,'onInput'])
Z([3,'search'])
Z([3,'search-input'])
Z([3,'请输入手机号'])
Z([3,'number'])
Z([[7],[3,'searchText']])
Z([[2,'&&'],[[7],[3,'isSearchBoxEmpty']],[[2,'!'],[[7],[3,'isSearching']]]])
Z([3,'switchTab'])
Z([3,'header-tabs-container'])
Z([[2,'==='],[[7],[3,'needSignUp']],[1,'0']])
Z([3,'attendance'])
Z([[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isSearchBoxEmpty']]],[[7],[3,'isSearching']]],[1,'margin-top: 144rpx'],[1,'']])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'userId']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]],[1,'onOpenComment'],[1,'']])
Z([3,'attendance-item-status'])
Z([[6],[[7],[3,'item']],[3,'avatarUrl']])
Z([[6],[[7],[3,'item']],[3,'userName']])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,3]])
Z([[2,'||'],[[2,'!'],[[7],[3,'list']]],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'showComment']])
Z([[7],[3,'showExport']])
Z([[7],[3,'activityId']])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_0=true;
var x=['./pages/fansClub/pages/activity/attendance.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_0_1()
var oD=e_[x[0]].j
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var cI=_mz(z,'fans-input',['catch:blur',1,'catch:confirm',1,'catch:focus',2,'catch:input',3,'confirmType',4,'containerClass',5,'placeholder',6,'type',7,'value',8],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
}
oH.wxXCkey=1
_(r,hG)
var aL=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'view',['catchtap',18,'class',1,'data-img',2,'data-name',3,'data-userid',4],[],xQ,oP,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,23,xQ,oP,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,16,bO,e,s,gg,eN,'item','index','{{item.userId}}')
var tM=_v()
_(aL,tM)
if(_oz(z,24,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(r,aL)
var fE=_v()
_(r,fE)
if(_oz(z,25,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,26,e,s,gg)){cF.wxVkey=1
var oV=_mz(z,'fans-export',['activityId',27,'type',1],[],e,s,gg)
_(cF,oV)
}
_ic(x[1],e_,x[0],e,s,r,gg);
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = [$gwx29_XC_0, './pages/fansClub/pages/activity/attendance.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/attendance.wxml'] = $gwx29_XC_0( './pages/fansClub/pages/activity/attendance.wxml' );
	;__wxRoute = "pages/fansClub/pages/activity/attendance";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/activity/attendance.js";define("pages/fansClub/pages/activity/attendance.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},n=require("../../../../scripts/utils").debounce,i=getApp(),a=function(t,e){return t+e.seatNum};i.MoviePage({data:{navBar:{title:"到场影迷"},list:[],activeTab:"all",showComment:!1,isSearchBoxEmpty:!0,searchText:"",showExport:!1,isSearching:!1,needSignUp:null},inputValue:"",current:0,step:50,listSource:[],onLoad:function(t){this.fanActivityItemId=t.fanActivityItemId,this.needSignUp=t.needSignUp,this.setData({activityId:this.fanActivityItemId,needSignUp:this.needSignUp}),this.onSearch=n(this.fetchData.bind(this),500)},onShow:function(){this.fetchData()},onReachBottom:function(){var t=this.data,e=t.list,n=(t.activeTab,this.current),i=this.listSource;if(n<i.length){var a=n+this.step;n=a,this.setData({list:e.concat(i.slice(n,a))})}},fetchData:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"all",s=this.fanActivityItemId,o=this.inputValue;s&&i.request().get("/api/planetplus/home/responsible/presentFans.json").header({"content-type":"application/json",token:i.$user&&i.$user.token}).query({fanActivityItemId:s,phoneNum:o}).config({loading:!0}).proxyhost("fansclub").end().then((function(i){if(t.inputValue===o){var s=i.body,r=s.data,c=r.presentFanModels,u=void 0===c?[]:c,h=r.signInFanModels,l=void 0===h?[]:h,p=r.commentFanModels,f=void 0===p?[]:p,d=s.success,m=s.alertMsg;if(d){var v=[];v="comment"===n?f:"sign"===n?l:u,t.listSource=v,t.current=50;var y={};o||(y={allCount:u.reduce(a,0),signCount:l.reduce(a,0),commentCount:f.reduce(a,0)}),t.setData(e({},y,{list:v.slice(0,50),activeTab:n,showExport:!!u.length}))}else t.toast(m)}})).catch((function(e){t.reportError(e)}))},onOpenComment:function(t){var e=this,n=t.currentTarget.dataset,a=n.userid,s=n.name,o=n.img,r=this.fanActivityItemId;this.setData({toastUserName:s,toastImg:o}),i.request().get("/api/planetplus/home/responsible/presentFans/comment.json").header({"content-type":"application/json",token:i.$user&&i.$user.token}).query({fanActivityItemId:r,userId:a}).proxyhost("fansclub").end().then((function(t){var n=t.body,i=n.data,a=n.success,s=n.alertMsg;e.setData({toastScore:i.score,toastContent:i.content},(function(){a?e.setData({showComment:!0}):e.toast(s)}))}))},onCloseComment:function(){this.setData({showComment:!1})},switchTab:function(t){var e=t.target.dataset.tab;this.fetchData(e)},onInput:function(e){var n="object"===t(e.detail)?e.detail.value:e.detail,i=!n.length;this.setData({isSearchBoxEmpty:i}),this.inputValue=n,n&&this.onSearch()},onClear:function(t){this.setData({searchText:"",isSearchBoxEmpty:!0,list:[]}),this.inputValue="",this.fetchData()},onBlur:function(){var t=this.data.list,e=void 0===t?[]:t;this.inputValue||(e=this.listSource.slice(0,50),this.current=50),this.setData({isSearching:!1,list:e})},onFocus:function(){this.inputValue?(this.setData({isSearching:!0}),this.fetchData()):this.setData({isSearching:!0,list:[]})},onConfirm:function(t){this.onInput(t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/fansClub/pages/activity/attendance.js'});require("pages/fansClub/pages/activity/attendance.js");