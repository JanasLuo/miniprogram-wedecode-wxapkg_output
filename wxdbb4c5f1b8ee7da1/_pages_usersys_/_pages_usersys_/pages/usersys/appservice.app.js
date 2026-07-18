/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx21 || [];
function gz$gwx21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_1)return __WXML_GLOBAL__.ops_cached.$gwx21_1
__WXML_GLOBAL__.ops_cached.$gwx21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fans-list'])
Z([[2,'&&'],[[7],[3,'list']],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'vipType']],[1,0]])
Z([[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_1);return __WXML_GLOBAL__.ops_cached.$gwx21_1
}
function gz$gwx21_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_2)return __WXML_GLOBAL__.ops_cached.$gwx21_2
__WXML_GLOBAL__.ops_cached.$gwx21_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feed-list'])
Z([[2,'&&'],[[7],[3,'feedList']],[[2,'==='],[[6],[[7],[3,'feedList']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([[7],[3,'feedList']])
Z(z[2])
Z([3,'feed'])
Z([[6],[[7],[3,'item']],[3,'commentId']])
Z([3,'feed-comment'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'score']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'text']],[[6],[[7],[3,'item']],[3,'commentText']]])
Z([[6],[[7],[3,'item']],[3,'ipLocName']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_2);return __WXML_GLOBAL__.ops_cached.$gwx21_2
}
__WXML_GLOBAL__.ops_set.$gwx21=z;
__WXML_GLOBAL__.ops_init.$gwx21=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/usersys/userhome/components/_fans-list.wxml','./pages/usersys/userhome/components/_feed-list.wxml'];d_[x[0]]={}
d_[x[0]]["fans-list"]=function(e,s,r,gg){
var z=gz$gwx21_1()
var b=x[0]+':fans-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/usersys/userhome/components/_fans-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,2,fE,e,s,gg,oD,'item','index','index')
}
var xC=_v()
_(r,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["feed-list"]=function(e,s,r,gg){
var z=gz$gwx21_2()
var b=x[1]+':feed-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/usersys/userhome/components/_feed-list.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',5,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,6,cF,fE,gg)){oJ.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',7,cF,fE,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,8,cF,fE,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,9,cF,fE,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
}
var lK=_v()
_(cI,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx21_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/components/_fans-list.wxml'] = [$gwx21, './pages/usersys/userhome/components/_fans-list.wxml'];else __wxAppCode__['pages/usersys/userhome/components/_fans-list.wxml'] = $gwx21( './pages/usersys/userhome/components/_fans-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/usersys/userhome/components/_feed-list.wxml'] = [$gwx21, './pages/usersys/userhome/components/_feed-list.wxml'];else __wxAppCode__['pages/usersys/userhome/components/_feed-list.wxml'] = $gwx21( './pages/usersys/userhome/components/_feed-list.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userhome/scripts/_user-home-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getUserCode=function(){var t=(e.getUser()||{}).token;return e.request().get("/sns/user/userCode.json").header({token:t}).query({channelId:e.channelId}).host("api").end().then((function(e){return e.body&&e.body.data||{}}))},exports.userProfile=function(n){var r=e.getUser()||{},o=r.token,s=r.userId;return e.request().get("/sns/user/v2/profile.json").header({token:o}).query({userCode:n,userId:s,channelId:t}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.ugcCount=function(){var n=e.getUser()||{},r=n.token,o="/review/user/"+n.userId+"/v1/ugcCount.json";return e.request().get(o).header({token:r,channelId:t,"content-type":"application/json;charset=UTF-8"}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.feedList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId,d="/sns/user/"+u+"/v3/feed.json";return e.request().get(d).header({token:s,"content-type":"application/json;charset=UTF-8"}).query({userId:u,offset:n,limit:r,channelId:t,timestamp:+new Date}).host("api").end().then((function(e){return e&&e.body&&e.body.data||{}}))},exports.fansList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId;return e.request().get("/sns/user/fanslist.json").header({token:s}).query({channelId:t,userId:u,offset:n,limit:r}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.followList=function(n,r){var o=e.getUser()||{},s=o.token,u=o.userId;return e.request().get("/sns/user/followlist.json").header({token:s}).query({channelId:t,userId:u,offset:n,limit:r}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.deleteViewed=function(n){var r=e.getUser()||{},o=r.token,s=r.userId,u="/review/user/movie/"+n+"/viewed.json";return e.request().delete(u).header({token:o,channelId:t}).query({userId:s}).host("api").end().then((function(e){return e&&e.body||{}}))},exports.delCollect=function(t){var n=(e.getUser()||{}).token;return e.request().post("/maoyansh/myshow/ajax/newFavor/cancelFavor").header("content-type","application/json").query({token:n,sellChannel:7}).send({favorType:1,favorId:t}).end().then((function(e){return e&&e.body||{}}))},exports.delCollectComment=function(t){var n=(e.getUser()||{}).token;return e.request().post("/comment/remove").host("yanchu").header({token:n,"content-type":"application/json;charset=UTF-8"}).send({commentId:t}).ta().end().then((function(e){return e&&e.body||{}}))};var e=getApp(),t=e.channelId}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userhome/scripts/_user-home-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userinfo/_constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=[{name:"信息技术",items:["互联网","IT","通信","游戏"]},{name:"金融保险",items:["投资","股票基金","保险","银行","信托担保"]},{name:"商业服务",items:["咨询","贸易","美容保健","家政服务","旅游","餐饮酒店","娱乐休闲","批发零售","汽车"]},{name:"建筑地产",items:["房地产","建筑","物业","装修"]},{name:"工程制造",items:["机械制造","生物医药","食品","服装","能源","化工"]},{name:"交通运输",items:["航空","铁路","航运船舶","公共交通","物流运输"]},{name:"文化传媒",items:["媒体出版","设计","广告创意","动漫","公关会展","摄影"]},{name:"娱乐体育",items:["影视","运动体育","音乐","模特"]},{name:"公共事业",items:["医疗","教育","科研","政府机关","公益机构","农林牧渔"]},{name:"学生",items:["学生"]},{name:"其他",items:["其他"]}],m=[],t=e[0].items;e.forEach((function(e){m.push(e.name)}));var i=[m,t];module.exports={occupations:e,genderList:["男","女"],marriageList:["单身","热恋中","已婚","为人父母"],occupationList:i}}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userinfo/_constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/usersys/userinfo/script/_updateUserInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t=require("../../../../scripts/md5"),a=require("../../../../scripts/utils");module.exports={updateUserInfo:function(r){var s=this,o=r.wxUserInfo,n=void 0===o?{}:o,i=r.wxCode,p=void 0===i?"":i,c=r.callback,u=n.rawData,d=void 0===u?"":u,v=n.signature,f=void 0===v?"":v,g=n.iv,m=void 0===g?"":g,w=n.encryptedData,x=void 0===w?"":w,h=a.stringConcat(e.appName,"sdwasxacax",d,p,f,m,e.$user.token);h=t(h),e.request().post("/api/account/v1/updateweappuserinfo").proxyhost("usercenter").send({sign:h,code:p,appName:e.appName,rawData:d,signature:f,encryptedData:x,iv:m,token:e.$user.token}).end().then((function(e){a.safeGet(e,"body").error?(s.toast(e.error.message||"获取登录信息失败，请稍后重试"),c&&c()):c&&c(d)})).catch((function(e){s.toast(e.message||"获取登录信息失败，请稍后重试"),c&&c()}))}}}();
},{isPage:false,isComponent:false,currentFile:'pages/usersys/userinfo/script/_updateUserInfo.js'});