$gwx18_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_14 || [];
function gz$gwx18_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindv2__vc-boxer'])
Z([3,'bindv2__vc'])
Z([3,'bindv2__vc--title'])
Z([3,'安全验证'])
Z([3,'bindv2__vc--subtitle'])
Z([3,'为了您的账户安全，请获取验证码并填写验证码信息'])
Z([a,[3,'bindv2__vc-input '],[[2,'?:'],[[7],[3,'errTips']],[1,'err-bg'],[1,'']]])
Z([3,'fixAutoFillBlur'])
Z([3,'handleVeriFocus'])
Z([3,'listenVerifyInput'])
Z([3,'input'])
Z([[7],[3,'verifyFocus']])
Z([3,'6'])
Z([3,'d*'])
Z([3,'输入验证码'])
Z([[2,'?:'],[[7],[3,'isXCX']],[1,'number'],[1,'tel']])
Z([[7],[3,'verifyValue']])
Z([[7],[3,'showCloseBtn']])
Z([3,'handleVerNum'])
Z([3,'close'])
Z([[7],[3,'sendCodeText']])
Z([3,'sendVerifyCode'])
Z([a,[3,'send '],[[2,'?:'],[[7],[3,'showSendCodeBg']],[1,'send-code'],[1,'']]])
Z([a,[[2,'||'],[[7],[3,'countDownText']],[1,'发送验证码']]])
Z([[7],[3,'showSucTips']])
Z([3,'bindv2__vc--suc-tips'])
Z([3,'icon'])
Z([3,'text'])
Z([3,'\n                语音验证码已发送，请注意接听'])
Z([3,'remind'])
Z([3,'0575/025/95/0592/010'])
Z([3,'等开头的电话\n            '])
Z([[7],[3,'showErrTips']])
Z([3,'bindv2__vc-err-tips'])
Z(z[26])
Z([3,'handleErrTipsClick'])
Z(z[27])
Z([[7],[3,'errTipsIsClick']])
Z([a,[[7],[3,'errTips']]])
Z([a,[3,'bindv2__vc-btn '],[[2,'?:'],[[2,'==='],[[7],[3,'modifyBtnLayout']],[1,'relative']],[1,'relative'],[1,'']]])
Z([3,'handleBtnClick'])
Z([3,'bindv2__vc-btn--cancel'])
Z([3,'cancel'])
Z([3,'取消'])
Z(z[40])
Z([3,'bindv2__vc-btn--confirm'])
Z([3,'confirm'])
Z([3,'确认'])
Z([3,'bindv2__vc--mask'])
Z([[7],[3,'showLoading']])
Z([[7],[3,'isXCX']])
Z([3,'onFailure'])
Z([3,'onJcapCancel'])
Z([3,'onJcapLoad'])
Z([3,'onSuccess'])
Z([3,'myJcapPlugin'])
Z([3,'master'])
Z([[7],[3,'sessionId']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_14=true;
var x=['./pages/my_pages/accountv2/components/verify-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_14_1()
var o2L=_n('view')
_rz(z,o2L,'class',0,e,s,gg)
var c4L=_n('view')
_rz(z,c4L,'class',1,e,s,gg)
var c7L=_n('view')
_rz(z,c7L,'class',2,e,s,gg)
var o8L=_oz(z,3,e,s,gg)
_(c7L,o8L)
_(c4L,c7L)
var l9L=_n('view')
_rz(z,l9L,'class',4,e,s,gg)
var a0L=_oz(z,5,e,s,gg)
_(l9L,a0L)
_(c4L,l9L)
var tAM=_n('view')
_rz(z,tAM,'class',6,e,s,gg)
var oDM=_mz(z,'input',['bindblur',7,'bindfocus',1,'bindinput',2,'class',3,'focus',4,'maxlength',5,'pattern',6,'placeholder',7,'type',8,'value',9],[],e,s,gg)
_(tAM,oDM)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,17,e,s,gg)){eBM.wxVkey=1
var xEM=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
_(eBM,xEM)
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,20,e,s,gg)){bCM.wxVkey=1
var oFM=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var fGM=_oz(z,23,e,s,gg)
_(oFM,fGM)
_(bCM,oFM)
}
eBM.wxXCkey=1
bCM.wxXCkey=1
_(c4L,tAM)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,24,e,s,gg)){h5L.wxVkey=1
var cHM=_n('view')
_rz(z,cHM,'class',25,e,s,gg)
var hIM=_n('text')
_rz(z,hIM,'class',26,e,s,gg)
_(cHM,hIM)
var oJM=_n('view')
_rz(z,oJM,'class',27,e,s,gg)
var cKM=_oz(z,28,e,s,gg)
_(oJM,cKM)
var oLM=_n('text')
_rz(z,oLM,'class',29,e,s,gg)
var lMM=_oz(z,30,e,s,gg)
_(oLM,lMM)
_(oJM,oLM)
var aNM=_oz(z,31,e,s,gg)
_(oJM,aNM)
_(cHM,oJM)
_(h5L,cHM)
}
var o6L=_v()
_(c4L,o6L)
if(_oz(z,32,e,s,gg)){o6L.wxVkey=1
var tOM=_n('view')
_rz(z,tOM,'class',33,e,s,gg)
var ePM=_n('text')
_rz(z,ePM,'class',34,e,s,gg)
_(tOM,ePM)
var bQM=_mz(z,'text',['bindtap',35,'class',1,'data-isclick',2],[],e,s,gg)
var oRM=_oz(z,38,e,s,gg)
_(bQM,oRM)
_(tOM,bQM)
_(o6L,tOM)
}
var xSM=_n('view')
_rz(z,xSM,'class',39,e,s,gg)
var oTM=_mz(z,'view',['bindtap',40,'class',1,'data-type',2],[],e,s,gg)
var fUM=_oz(z,43,e,s,gg)
_(oTM,fUM)
_(xSM,oTM)
var cVM=_mz(z,'view',['bindtap',44,'class',1,'data-type',2],[],e,s,gg)
var hWM=_oz(z,47,e,s,gg)
_(cVM,hWM)
_(xSM,cVM)
_(c4L,xSM)
h5L.wxXCkey=1
o6L.wxXCkey=1
_(o2L,c4L)
var oXM=_n('view')
_rz(z,oXM,'class',48,e,s,gg)
_(o2L,oXM)
var cYM=_n('bind-loading')
_rz(z,cYM,'show',49,e,s,gg)
_(o2L,cYM)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,50,e,s,gg)){f3L.wxVkey=1
var oZM=_mz(z,'jcap',['bind:onFailure',51,'bind:onJcapCancel',1,'bind:onJcapLoad',2,'bind:onSuccess',3,'id',4,'nev',5,'sessionId',6],[],e,s,gg)
_(f3L,oZM)
}
f3L.wxXCkey=1
f3L.wxXCkey=3
_(r,o2L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my_pages/accountv2/components/verify-code/index.wxml'] = [$gwx18_XC_14, './pages/my_pages/accountv2/components/verify-code/index.wxml'];else __wxAppCode__['pages/my_pages/accountv2/components/verify-code/index.wxml'] = $gwx18_XC_14( './pages/my_pages/accountv2/components/verify-code/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/my_pages/accountv2/components/verify-code/index.wxss'] = setCssToHead([".",[1],"bindv2__vc{position:fixed;left:50%;top:",[0,158],";width:",[0,540],";min-height:",[0,420],";margin-left:",[0,-270],";background-color:#fff;border-radius:",[0,12],";font-size:0;box-sizing:border-box;z-index:11}\n.",[1],"bindv2__vc--mask{position:fixed;left:0;right:0;top:0;bottom:0;background-color:rgba(0,0,0,.1);z-index:5}\n.",[1],"bindv2__vc--title{position:relative;height:",[0,92],";width:100%;line-height:",[0,92],";text-align:center;color:#333;font-size:",[0,32],"}\n.",[1],"bindv2__vc--title:after{position:absolute;content:\x22\x22;left:0;right:0;bottom:0;height:1px;background-color:#e5e5e5}\n@media (-webkit-max-device-pixel-ratio:2){.",[1],"bindv2__vc--title:after{-webkit-transform:scaleY(.5);transform:scaleY(.5)}\n}@media (-webkit-max-device-pixel-ratio:3){.",[1],"bindv2__vc--title:after{-webkit-transform:scaleY(.33);transform:scaleY(.33)}\n}.",[1],"bindv2__vc--subtitle{display:-webkit-box;overflow:hidden;text-overflow:ellipsis;-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333}\n.",[1],"bindv2__vc--subtitle,.",[1],"bindv2__vc--suc-tips{width:",[0,480],";margin:",[0,14]," auto;font-size:",[0,24],"}\n.",[1],"bindv2__vc--suc-tips{display:-webkit-flex;display:flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;-webkit-align-items:center;align-items:center;color:#999;word-break:break-all}\n.",[1],"bindv2__vc--suc-tips .",[1],"remind{color:#e93b3d}\n.",[1],"bindv2__vc--suc-tips .",[1],"icon{-webkit-flex:0 0 ",[0,28],";flex:0 0 ",[0,28],";width:",[0,24],";height:",[0,24],";margin-top:",[0,-2],";margin-right:",[0,10],";background:url(https://img11.360buyimg.com/jdphoto/s24x24_jfs/t1/8539/11/3797/901/5bd82b33Eca54cc83/a819b930a1103a80.png) no-repeat 50%;background-size:",[0,24],"}\n.",[1],"bindv2__vc--suc-tips .",[1],"text{color:#999;letter-spacing:0;line-height:1.5}\n.",[1],"bindv2__vc-err-tips{display:-webkit-flex;display:flex;margin:",[0,4]," ",[0,30]," ",[0,108],";-webkit-flex-flow:row nowrap;flex-flow:row nowrap;-webkit-align-items:center;align-items:center;color:#e93b3d;font-size:",[0,24],";line-height:1.5}\n.",[1],"bindv2__vc-err-tips .",[1],"icon{-webkit-flex:0 0 ",[0,30],";flex:0 0 ",[0,30],";width:",[0,24],";height:",[0,24],";background:url(https://img11.360buyimg.com/jdphoto/s26x22_jfs/t1/6367/35/3630/578/5bd66dbcEe2be82fd/83d22064331c8c13.png) no-repeat scroll 50%;background-size:",[0,24],";margin-top:",[0,-4],";margin-right:",[0,10],"}\n.",[1],"bindv2__vc-err-tips .",[1],"text{position:relative;-webkit-flex-flow:row wrap;flex-flow:row wrap;-webkit-flex:1 1 auto;flex:1 1 auto;line-height:1.5;box-sizing:border-box}\n.",[1],"bindv2__vc-input{display:-webkit-flex;display:flex;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;width:",[0,480],";height:",[0,88],";margin:",[0,14]," auto 0;background-color:#f7f7f7;-webkit-align-items:center;align-items:center;font-size:",[0,28],";color:#333}\n.",[1],"bindv2__vc-input.",[1],"err-bg{background-color:#fdf0f0}\n.",[1],"bindv2__vc-input .",[1],"close{position:relative;width:",[0,80],";height:",[0,80],";-webkit-flex:0 0 ",[0,80],";flex:0 0 ",[0,80],"}\n.",[1],"bindv2__vc-input .",[1],"close:after{position:absolute;top:50%;right:",[0,20],";width:",[0,30],";height:",[0,30],";-webkit-transform:translateY(-50%);transform:translateY(-50%);content:\x22\\20\x22;background:url(https://img11.360buyimg.com/jdphoto/s30x30_jfs/t1/1248/24/12947/614/5bd66ba7E27306b54/09935533ca93fa80.png);background-size:",[0,30],"}\n.",[1],"bindv2__vc-input .",[1],"input{-webkit-flex:1 1 auto;flex:1 1 auto;box-sizing:border-box;padding-left:",[0,20],"}\n.",[1],"bindv2__vc-input .",[1],"input.",[1],"err{color:#e93b3d}\n.",[1],"bindv2__vc-input .",[1],"send{position:relative;padding:0 ",[0,20],";font-size:",[0,28],";-webkit-flex:0 0 auto;flex:0 0 auto;color:#f3caca}\n.",[1],"bindv2__vc-input .",[1],"send.",[1],"send-code{color:#e93b3d}\n.",[1],"bindv2__vc-input .",[1],"send:before{position:absolute;content:\x22\x22;width:1px;left:0;top:0;bottom:0;background-color:#e5e5e5}\n@media (-webkit-max-device-pixel-ratio:2){.",[1],"bindv2__vc-input .",[1],"send:before{-webkit-transform:scaleX(.5);transform:scaleX(.5)}\n}@media (-webkit-max-device-pixel-ratio:3){.",[1],"bindv2__vc-input .",[1],"send:before{-webkit-transform:scaleX(.33);transform:scaleX(.33)}\n}.",[1],"bindv2__vc-btn{display:-webkit-flex;display:flex;position:absolute;bottom:0;-webkit-flex-flow:row nowrap;flex-flow:row nowrap;-webkit-align-items:center;align-items:center;height:",[0,88],";line-height:",[0,88],";width:100%;font-size:",[0,28],";color:#333}\n.",[1],"bindv2__vc-btn.",[1],"relative{position:relative}\n.",[1],"bindv2__vc-btn:before{position:absolute;top:0;left:0;right:0;height:1px;content:\x22\x22;background-color:#e5e5e5}\n@media (-webkit-max-device-pixel-radio:2){.",[1],"bindv2__vc-btn:before{-webkit-transform:scaleY(.5);transform:scaleY(.5)}\n}@media (-webkit-max-device-pixel-radio:3){.",[1],"bindv2__vc-btn:before{-webkit-transform:scaleY(.33);transform:scaleY(.33)}\n}.",[1],"bindv2__vc-btn--confirm{color:#e93b3d}\n.",[1],"bindv2__vc-btn--cancel,.",[1],"bindv2__vc-btn--confirm{-webkit-flex:1 0 auto;flex:1 0 auto;text-align:center}\n.",[1],"bindv2__vc-btn--cancel{position:relative}\n.",[1],"bindv2__vc-btn--cancel:after{position:absolute;right:0;top:0;bottom:0;width:1px;content:\x22\x22;background-color:#e5e5e5}\n@media (-webkit-max-device-pixel-radio:2){.",[1],"bindv2__vc-btn--cancel:after{-webkit-transform:scaleX(.5);transform:scaleX(.5)}\n}@media (-webkit-max-device-pixel-radio:3){.",[1],"bindv2__vc-btn--cancel:after{-webkit-transform:scaleX(.33);transform:scaleX(.33)}\n}",],undefined,{path:"./pages/my_pages/accountv2/components/verify-code/index.wxss"});
}