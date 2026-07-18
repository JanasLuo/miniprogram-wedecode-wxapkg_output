/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29 || [];
function gz$gwx29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_1
__WXML_GLOBAL__.ops_cached.$gwx29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-main'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_1
}
function gz$gwx29_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_2)return __WXML_GLOBAL__.ops_cached.$gwx29_2
__WXML_GLOBAL__.ops_cached.$gwx29_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'candidate-item'])
Z([[2,'?:'],[[7],[3,'hasCheckbox']],[1,'toggleSelect'],[1,'']])
Z([3,'candidate one-px-border-bottom'])
Z([[7],[3,'index']])
Z([[7],[3,'userId']])
Z([[7],[3,'hasCheckbox']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,104]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,106]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]],[[2,'>'],[[6],[[7],[3,'briefInfo']],[3,'remainingNum']],[[7],[3,'approvedNum']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_2);return __WXML_GLOBAL__.ops_cached.$gwx29_2
}
__WXML_GLOBAL__.ops_set.$gwx29=z;
__WXML_GLOBAL__.ops_init.$gwx29=true;
var nv_require=function(){var nnm={"p_./pages/fansClub/pages/activity/tpl/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/fansClub/pages/activity/attendance.wxml']={};
f_['./pages/fansClub/pages/activity/attendance.wxml']['format'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/attendance.wxml']['format']();

f_['./pages/fansClub/pages/activity/enroll-result.wxml']={};
f_['./pages/fansClub/pages/activity/enroll-result.wxml']['result'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/enroll-result.wxml']['result']();

f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']={};
f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']['format'] =f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] || nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
f_['./pages/fansClub/pages/activity/tpl/enroll.wxml']['format']();

f_['./pages/fansClub/pages/activity/tpl/tools.wxs'] = nv_require("p_./pages/fansClub/pages/activity/tpl/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_TYPE_MAP = ({'nv_enroll':['城市：','影院：','场次：'],'nv_result':['城市：','影院：','场次信息：','联系方式：'],});function nv_infos(nv_type,nv_data){var nv_names = nv_TYPE_MAP[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))];return(nv_data.nv_map((function (nv_v,nv_i){return(({nv_name:nv_names[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))],nv_content:nv_v,}))})))};function nv_getIconClass(nv_index,nv_current){if (nv_index === nv_current){return('pending')};if (nv_index < nv_current){return('finished')};return('next')};var nv_ATTENDANCE_STATUS = ({'nv_0':'enroll','nv_1':'sign','nv_2':'ticket','nv_3':'commented',});function nv_getCommentArray(nv_number){var nv_result = [];var nv_count = 5;while(nv_count > 0){if (nv_number < 2){nv_result.nv_push(0.5)} else if (nv_number >= 2){nv_result.nv_push(1)} else {nv_result.nv_push(0)};nv_number = nv_number - 2;nv_count--};return(nv_result)};nv_module.nv_exports.nv_status = nv_ATTENDANCE_STATUS;nv_module.nv_exports.nv_infos = nv_infos;nv_module.nv_exports.nv_getIconClass = nv_getIconClass;nv_module.nv_exports.nv_getCommentArray = nv_getCommentArray;return nv_module.nv_exports;}

var x=['./pages/fansClub/pages/activity/tpl/enroll.wxml','./pages/fansClub/pages/user/tpl/candidate-item.wxml'];d_[x[0]]={}
d_[x[0]]["activity-main"]=function(e,s,r,gg){
var z=gz$gwx29_1()
var b=x[0]+':activity-main'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/activity/tpl/enroll.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["candidate-item"]=function(e,s,r,gg){
var z=gz$gwx29_2()
var b=x[1]+':candidate-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/fansClub/pages/user/tpl/candidate-item.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx29_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/activity/tpl/enroll.wxml'] = [$gwx29, './pages/fansClub/pages/activity/tpl/enroll.wxml'];else __wxAppCode__['pages/fansClub/pages/activity/tpl/enroll.wxml'] = $gwx29( './pages/fansClub/pages/activity/tpl/enroll.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/user/tpl/candidate-item.wxml'] = [$gwx29, './pages/fansClub/pages/user/tpl/candidate-item.wxml'];else __wxAppCode__['pages/fansClub/pages/user/tpl/candidate-item.wxml'] = $gwx29( './pages/fansClub/pages/user/tpl/candidate-item.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/scripts/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,r,e){var n=String(t);return!n||n.length>=r?t:""+Array(r+1-n.length).join(e)+t}module.exports={promisify:function(t,r){return new Promise((function(e,n){t({options:r,success:function(t){e(t)},fail:function(t){n(t)}})}))},safeGet:function(t,r,e){var n=r.replace(/\[([^\[\]]*)\]/g,".$1.").split(".").filter((function(t){return""!==t})).reduce((function(t,r){return t&&t[r]}),t);return void 0===n?e:n},formatDate:function(r,e){var n=new Date(r);return e.replace(/\[.*?\]|Y{2,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,(function(r){switch(r){case"YY":return n.getFullYear().slice(-2);case"YYYY":return n.getFullYear();case"MM":return t(n.getMonth()+1,2,"0");case"DD":return t(n.getDate(),2,"0");case"HH":return t(n.getHours(),2,"0");case"mm":return t(n.getMinutes(),2,"0");default:return n}}))},padStart:t,calStrLen:function(t){var r=0;t=""+t;var e=!0,n=!1,u=void 0;try{for(var a,i=t[Symbol.iterator]();!(e=(a=i.next()).done);e=!0)a.value,r++}catch(t){n=!0,u=t}finally{try{!e&&i.return&&i.return()}finally{if(n)throw u}}return r}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/scripts/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/tpl/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();module.exports={showModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("SHOW_MODAL",o)},hideModal:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.emit("HIDE_MODAL",o)}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/tpl/modal/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/fansClub/pages/user/tpl/examination-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();module.exports={getExamineUsers:function(n,t){return e.request().get("/api/planetplus/home/responsible/examineUsers.json").header({"content-type":"application/json",token:e.$user&&e.$user.token}).proxyhost("fansclub").query({fanActivityItemId:n,phoneNum:t}).end()},submitExamine:function(n){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s=arguments[2];return e.request().post("/api/planetplus/home/responsible/examine.json").header({"content-type":"application/x-www-form-urlencoded",token:e.$user&&e.$user.token}).proxyhost("fansclub").send({fanActivityItemId:n,userIdList:t,random:s}).end()}}}();
},{isPage:false,isComponent:false,currentFile:'pages/fansClub/pages/user/tpl/examination-api.js'});