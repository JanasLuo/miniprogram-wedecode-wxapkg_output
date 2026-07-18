var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z(z[0])
Z([3,'activity-img'])
Z([3,'aspectFill'])
Z([[7],[3,'imageURL']])
Z([3,'activity-desc'])
Z([3,'activity-title text-ellipsis2'])
Z([a,[[7],[3,'name']]])
Z([3,'activity-infos'])
Z([[12],[[6],[[7],[3,'format']],[3,'infos']],[[5],[[5],[[7],[3,'infoType']]],[[7],[3,'infos']]]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'activity-info'])
Z([3,'activity-info-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'activity-info-content text-ellipsis2'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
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
Z([a,[3,'checkbox '],[[2,'?:'],[[7],[3,'isSelected']],[1,'selected'],[1,'']]])
Z([3,'text'])
Z([3,'nickname text-ellipsis'])
Z([a,[[7],[3,'userName']],[3,' ('],[[7],[3,'seatNum']],[3,'人)/'],[[7],[3,'phoneNum']]])
Z([3,'reason text-ellipsis'])
Z([3,'报名理由：'])
Z([a,[[7],[3,'reason']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,104]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]])
Z([3,'disqualified'])
Z([3,'right-btn'])
Z(z[4])
Z([3,'取消资格'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,106]],[[2,'==='],[[7],[3,'meetTimeLine']],[1,0]]],[[2,'==='],[[7],[3,'examineStatus']],[1,1]]],[[2,'>'],[[6],[[7],[3,'briefInfo']],[3,'remainingNum']],[[7],[3,'approvedNum']]]])
Z([3,'qualified'])
Z(z[15])
Z(z[4])
Z([3,'补录'])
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
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',5,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',6,e,s,gg)
var cF=_oz(z,7,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
_rz(z,eN,'class',11,lK,oJ,gg)
var bO=_n('view')
_rz(z,bO,'class',12,lK,oJ,gg)
var oP=_oz(z,13,lK,oJ,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('view')
_rz(z,xQ,'class',14,lK,oJ,gg)
var oR=_oz(z,15,lK,oJ,gg)
_(xQ,oR)
_(eN,xQ)
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,9,cI,e,s,gg,oH,'item','index','{{item.name}}')
_(oD,hG)
_(oB,oD)
_(r,oB)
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
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
_(xC,cF)
}
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var cI=_oz(z,9,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_n('view')
_rz(z,oJ,'class',10,e,s,gg)
var lK=_n('text')
var aL=_oz(z,11,e,s,gg)
_(lK,aL)
_(oJ,lK)
var tM=_oz(z,12,e,s,gg)
_(oJ,tM)
_(hG,oJ)
_(oB,hG)
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
var eN=_mz(z,'view',['bindtap',14,'class',1,'data-userid',2],[],e,s,gg)
var bO=_oz(z,17,e,s,gg)
_(eN,bO)
_(oD,eN)
}
var fE=_v()
_(oB,fE)
if(_oz(z,18,e,s,gg)){fE.wxVkey=1
var oP=_mz(z,'view',['bindtap',19,'class',1,'data-userid',2],[],e,s,gg)
var xQ=_oz(z,22,e,s,gg)
_(oP,xQ)
_(fE,oP)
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
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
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
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/fansClub/pages/_base.wxss'))__COMMON_STYLESHEETS__['./pages/fansClub/pages/_base.wxss']=["wx-button{background-color:#fff!important;color:#000!important;margin:0;padding:0}\nwx-button::after{border:none}\nbody{background-color:#fff}\n.",[1],"one-px-border-both,.",[1],"one-px-border-bottom,.",[1],"one-px-border-top{position:relative}\n.",[1],"one-px-border-both:before,.",[1],"one-px-border-top:before{border-top:1px solid #dcdcdc;color:#dcdcdc;content:\x22 \x22;height:1px;left:0;position:absolute;right:0;top:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:0 0;transform-origin:0 0;z-index:99}\n.",[1],"one-px-border-both:after,.",[1],"one-px-border-bottom:after{border-bottom:1px solid #dcdcdc;bottom:0;color:#dcdcdc;content:\x22 \x22;height:1px;left:0;position:absolute;right:0;-webkit-transform:scaleY(.5);transform:scaleY(.5);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n.",[1],"btn-full,.",[1],"btn-primary{background:#ff3c42!important;color:#fff!important;font-size:",[0,32],";height:",[0,98],";line-height:",[0,98],"}\n.",[1],"btn-primary{background-image:linear-gradient(-186deg,rgba(233,34,45,.4),rgba(210,30,146,.4))!important;border-radius:",[0,48],";box-shadow:0 ",[0,10]," ",[0,54]," 0 rgba(255,60,66,.18)!important;width:",[0,480],"}\n.",[1],"btn-full{background-image:linear-gradient(-134deg,#ff3c42,#fe3c76)!important;border-radius:",[0,49],";box-shadow:0 ",[0,12]," ",[0,120]," 0 rgba(255,60,92,.1)!important;width:100%}\n.",[1],"text-ellipsis{white-space:nowrap}\n.",[1],"text-ellipsis,.",[1],"text-ellipsis2{overflow:hidden;text-overflow:ellipsis}\n.",[1],"text-ellipsis2{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;word-break:break-all}\n.",[1],"no-activity{bottom:0;font-size:0;height:",[0,240],";left:0;margin:auto;position:fixed;right:0;top:0;width:",[0,750],"}\n.",[1],"no-activity .",[1],"empty-img{display:block;height:",[0,190],";margin:0 auto ",[0,24],";width:",[0,180],"}\n.",[1],"no-activity wx-view{color:#90969e;font-size:",[0,26],";margin:auto;text-align:center}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/fansClub/pages/activity/tpl/enroll.wxss'))__COMMON_STYLESHEETS__['./pages/fansClub/pages/activity/tpl/enroll.wxss']=[".",[1],"activity{color:#000;font-size:0}\n.",[1],"activity-main{display:-webkit-flex;display:flex;margin:",[0,36]," ",[0,26]," ",[0,42]," ",[0,36],";width:",[0,688],"}\n.",[1],"activity-img{border-radius:",[0,6],";-webkit-flex:none;flex:none;height:",[0,346],";margin-right:",[0,30],";width:",[0,240],"}\n.",[1],"activity-desc{-webkit-flex:none;flex:none;width:",[0,418],"}\n.",[1],"activity-type{background:rgba(255,211,197,.2);border:",[0,2]," solid #ff6c3d;border-radius:",[0,10],";color:#ff6c3d;display:inline-block;font-size:",[0,22],";height:",[0,26],";line-height:",[0,26],";margin-right:",[0,24],";padding:",[0,6]," ",[0,18],";position:relative;top:",[0,-5],"}\n.",[1],"activity-title{color:#000;font-size:",[0,34],";font-weight:500;line-height:",[0,48],";margin-bottom:",[0,14],"}\n.",[1],"activity-infos{-webkit-flex-direction:column;flex-direction:column;min-height:",[0,226],"}\n.",[1],"activity-info,.",[1],"activity-infos{display:-webkit-flex;display:flex}\n.",[1],"activity-info{font-size:0;margin-bottom:",[0,12],"}\n.",[1],"activity-info-name{-webkit-flex:0 0 auto;flex:0 0 auto;font-size:",[0,28],";font-weight:500;height:",[0,40],";line-height:",[0,40],"}\n.",[1],"activity-info-content{color:#848494;-webkit-flex:0 0 none;flex:0 0 none;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"activity-form{padding:0 ",[0,36]," ",[0,122],"}\n.",[1],"activity-form-control{margin-bottom:",[0,30],"}\n.",[1],"activity-footer{bottom:",[0,24],";padding:0 ",[0,24],";position:fixed;width:",[0,708],"}\n.",[1],"activity-footer wx-form{height:100%;position:relative;width:100%}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/fansClub/pages/user/tpl/candidate-item.wxss'))__COMMON_STYLESHEETS__['./pages/fansClub/pages/user/tpl/candidate-item.wxss']=[[2,"./pages/fansClub/pages/_base.wxss"],".",[1],"candidate{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;padding:",[0,24]," 0 ",[0,22],";position:relative;width:100%}\n.",[1],"candidate .",[1],"text{overflow:hidden}\n.",[1],"candidate .",[1],"checkbox{border:1px solid rgba(183,189,196,.6);border-radius:50%;box-sizing:border-box;-webkit-flex:none;flex:none;height:",[0,44],";margin-right:",[0,28],";width:",[0,44],"}\n.",[1],"candidate .",[1],"checkbox.",[1],"selected{background:no-repeat url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAMAAAApWqozAAAAb1BMVEX/PEL/////a3D/y83/9vb/1tf/l5r/Ymj/RUv/5uf/e3//SU//8vP/gYX/T1T/P0X/rK//m57/io7/Wl//oKP/yMr/kpX/nqH/dnr/7e7/zM7/wML/XmP/W2D/+vr/4+T/w8X/i4//cHT/UFb/TFIboBMRAAABJUlEQVQ4y5XVWZaDIBAF0CdIRIw4xZih0/P+19i0SU5KBIT3Sd0P4EAVMiuiq9kgG31T0/hu1ZaY9xokUl28WDCsUnw6cangzKlcY17BE3m1cdvAn2mJjwjmSHGLjUwvzBts5frEZYXNVOUDK0Tk+44FojLOmMXh4h9zRIYb3Mfi2mANf77O4oZnZA4RsDtzAyPZB7qwpUc6oA7bvCCPFSxsafkNA7nJj3wXsPiBJAcw5YPfQlI8ZrOm1sID2dN+1j5rKF0p7tpjDa2x0he3NbTDSnusoQKW9lpDM21rn9WOJ1qcs73Lonc9/ur0C1d4wrdiKR9WJLQCldRk4ttXwxMaY5vScuObedPGj4mKxw8gVUaPNiZih6bu+aLsGcdyYHUn7Nofc/sK/qmgvC0AAAAASUVORK5CYII\x3d);background-size:100%;border:none}\n.",[1],"candidate .",[1],"right-btn{border:",[0,1]," solid #ff3c42;border-radius:",[0,30],";box-sizing:border-box;color:#ff3c42;display:inline-block;font-size:",[0,24],";height:",[0,60],";line-height:",[0,60],";margin:auto 0;padding:0 ",[0,24],";position:absolute;right:0;text-align:center;top:",[0,35],"}\n.",[1],"candidate .",[1],"nickname{color:#333;font-size:",[0,30],";width:",[0,500],"}\n.",[1],"candidate .",[1],"reason{color:#999;display:inline-block;font-size:",[0,26],";line-height:",[0,42],";width:",[0,500],"}\n.",[1],"candidate .",[1],"reason wx-text{color:#333;line-height:",[0,37],"}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/fansClub/pages/app.wxss"})();;__wxAppCode__['pages/fansClub/pages/activity/tpl/enroll.wxss'] = setCssToHead([[2,"./pages/fansClub/pages/activity/tpl/enroll.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/fansClub/pages/activity/tpl/enroll.wxss:1:1224)",{path:"./pages/fansClub/pages/activity/tpl/enroll.wxss"});__wxAppCode__['pages/fansClub/pages/user/tpl/candidate-item.wxss'] = setCssToHead([[2,"./pages/fansClub/pages/user/tpl/candidate-item.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/fansClub/pages/user/tpl/candidate-item.wxss:1:1649)",{path:"./pages/fansClub/pages/user/tpl/candidate-item.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/fansClub/pages/');