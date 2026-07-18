$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'changePhone']])
Z([3,'changephone-wrapper'])
Z([3,'phone-title'])
Z([3,'请输入新的手机号'])
Z([3,'input-wrapper'])
Z([3,'country-code'])
Z([3,'+86'])
Z([3,'phoneInputHandler'])
Z([3,'phone-input'])
Z([[7],[3,'focus']])
Z([3,'11'])
Z([3,'请输入新的手机号'])
Z([3,'placeholder'])
Z([3,'number'])
Z([3,'onGetNewCodeClick'])
Z([a,[3,'get-newcode-btn '],[[2,'?:'],[[7],[3,'canGetNewCode']],[1,'active'],[1,'']]])
Z([[2,'?:'],[[7],[3,'canGetNewCode']],[[6],[[7],[3,'configData']],[3,'getNewCodeBtnStyle']],[1,'']])
Z([a,[[6],[[7],[3,'configData']],[3,'getNewCodeBtnText']]])
Z([[2,'==='],[[7],[3,'pageState']],[1,'bindNewPhone']])
Z([3,'bind-newphone-wrapper'])
Z([3,'bind-newphone-title'])
Z([3,'请输入验证码'])
Z([3,'bind-newphone-tip'])
Z([3,'若短信发送失败，请点击重新获取短信验证码'])
Z([3,'sendVerifyCodeClick'])
Z([3,'code-btn'])
Z([[2,'!'],[[6],[[7],[3,'countdown']],[3,'hidden']]])
Z([[6],[[7],[3,'configData']],[3,'sendCodeBtnStyle']])
Z([a,[[6],[[7],[3,'configData']],[3,'sendCodeBtnText']]])
Z(z[26])
Z([[6],[[7],[3,'countdown']],[3,'hidden']])
Z([3,'color: #999;'])
Z([a,[[6],[[7],[3,'countdown']],[3,'limit']],[3,'s后重新获取']])
Z([3,'codeInputHandler'])
Z([3,'code-input'])
Z(z[10])
Z([3,'6'])
Z([3,'请输入短信验证码'])
Z(z[13])
Z(z[14])
Z([3,'smart-check'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'checking']])
Z([3,'checking'])
Z([3,'img-wrapper'])
Z([3,'img-inner'])
Z([[6],[[7],[3,'checkImage']],[3,'shieldSrc']])
Z([3,'img-outter img-rotate'])
Z([[6],[[7],[3,'checkImage']],[3,'rotateSrc']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'checkSucc']])
Z(z[44])
Z([3,'img-outter'])
Z([[6],[[7],[3,'checkImage']],[3,'succSrc']])
Z([3,'text-wrapper'])
Z([3,'check-text'])
Z([a,[[7],[3,'checkText']]])
Z(z[49])
Z([3,'onChangePhoneClick'])
Z([3,'change-btn'])
Z([[6],[[7],[3,'configData']],[3,'changeBtnStyle']])
Z([a,[[6],[[7],[3,'configData']],[3,'changeBtnText']]])
Z([3,'yodaEvent'])
Z([3,'yoda-component'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./account/account-ext/pages/change-bind-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var oVC=_n('view')
_rz(z,oVC,'class',0,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
var aXC=_n('view')
_rz(z,aXC,'class',2,e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',3,e,s,gg)
var eZC=_n('text')
var b1C=_oz(z,4,e,s,gg)
_(eZC,b1C)
_(tYC,eZC)
_(aXC,tYC)
var o2C=_n('view')
_rz(z,o2C,'class',5,e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',6,e,s,gg)
var o4C=_oz(z,7,e,s,gg)
_(x3C,o4C)
_(o2C,x3C)
var f5C=_mz(z,'input',['bindinput',8,'class',1,'focus',2,'maxlength',3,'placeholder',4,'placeholderClass',5,'type',6],[],e,s,gg)
_(o2C,f5C)
_(aXC,o2C)
var c6C=_mz(z,'view',['bindtap',15,'class',1,'style',2],[],e,s,gg)
var h7C=_n('text')
var o8C=_oz(z,18,e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
_(aXC,c6C)
_(lWC,aXC)
}
else if(_oz(z,19,e,s,gg)){lWC.wxVkey=2
var c9C=_n('view')
_rz(z,c9C,'class',20,e,s,gg)
var o0C=_n('view')
_rz(z,o0C,'class',21,e,s,gg)
var lAD=_n('text')
var aBD=_oz(z,22,e,s,gg)
_(lAD,aBD)
_(o0C,lAD)
_(c9C,o0C)
var tCD=_n('view')
_rz(z,tCD,'class',23,e,s,gg)
var eDD=_oz(z,24,e,s,gg)
_(tCD,eDD)
_(c9C,tCD)
var bED=_mz(z,'view',['bindtap',25,'class',1,'hidden',2,'style',3],[],e,s,gg)
var oFD=_oz(z,29,e,s,gg)
_(bED,oFD)
_(c9C,bED)
var xGD=_mz(z,'view',['class',30,'hidden',1,'style',2],[],e,s,gg)
var oHD=_oz(z,33,e,s,gg)
_(xGD,oHD)
_(c9C,xGD)
var fID=_mz(z,'input',['bindinput',34,'class',1,'focus',2,'maxlength',3,'placeholder',4,'placeholderClass',5,'type',6],[],e,s,gg)
_(c9C,fID)
_(lWC,c9C)
}
else{lWC.wxVkey=3
var cJD=_n('view')
_rz(z,cJD,'class',41,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,42,e,s,gg)){hKD.wxVkey=1
var cMD=_n('view')
_rz(z,cMD,'class',43,e,s,gg)
var oND=_n('view')
_rz(z,oND,'class',44,e,s,gg)
var lOD=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
_(oND,lOD)
var aPD=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(oND,aPD)
_(cMD,oND)
_(hKD,cMD)
}
else if(_oz(z,49,e,s,gg)){hKD.wxVkey=2
var tQD=_n('view')
var eRD=_n('view')
_rz(z,eRD,'class',50,e,s,gg)
var bSD=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(eRD,bSD)
_(tQD,eRD)
_(hKD,tQD)
}
var oTD=_n('view')
_rz(z,oTD,'class',53,e,s,gg)
var xUD=_n('text')
_rz(z,xUD,'class',54,e,s,gg)
var oVD=_oz(z,55,e,s,gg)
_(xUD,oVD)
_(oTD,xUD)
_(cJD,oTD)
var oLD=_v()
_(cJD,oLD)
if(_oz(z,56,e,s,gg)){oLD.wxVkey=1
var fWD=_mz(z,'view',['bindtap',57,'class',1,'style',2],[],e,s,gg)
var cXD=_n('text')
var hYD=_oz(z,60,e,s,gg)
_(cXD,hYD)
_(fWD,cXD)
_(oLD,fWD)
}
hKD.wxXCkey=1
oLD.wxXCkey=1
_(lWC,cJD)
}
lWC.wxXCkey=1
_(r,oVC)
var oZD=_mz(z,'yodaComp',['bind:yodaevent',61,'class',1,'id',2,'ref',3],[],e,s,gg)
_(r,oZD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = [$gwx0_XC_5, './account/account-ext/pages/change-bind-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = $gwx0_XC_5( './account/account-ext/pages/change-bind-phone/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxss'] = setCssToHead([".",[1],"page-wrapper{background:#fff;font-size:",[0,30],";padding:",[0,20],";text-align:center}\n.",[1],"smart-check{margin-top:",[0,60],"}\n.",[1],"img-wrapper{min-height:",[0,300],";position:relative;text-align:center}\n.",[1],"img-outter{bottom:0;height:",[0,200],";left:0;margin:auto;position:absolute;right:0;top:0;width:",[0,200],"}\n.",[1],"img-rotate{animation:outterRotate 2s linear infinite}\n.",[1],"img-inner{bottom:0;height:",[0,100],";left:0;margin:auto;position:absolute;right:0;top:0;width:",[0,100],"}\n.",[1],"text-wrapper{padding:0 ",[0,50],"}\n.",[1],"change-btn{border-radius:",[0,8],";height:",[0,88],";line-height:",[0,88],";margin-top:",[0,100],"}\n.",[1],"bind-newphone-wrapper,.",[1],"changephone-wrapper{padding:",[0,80],";text-align:left}\n.",[1],"phone-title{color:#333;font-size:",[0,44],";margin-bottom:",[0,100],"}\n.",[1],"input-wrapper{border-bottom:",[0,1]," solid #999;color:#333;display:flex;font-size:",[0,36],";padding-bottom:",[0,15],"}\n.",[1],"phone-input{padding-left:",[0,10],";text-align:left}\n.",[1],"country-code{color:#333;font-size:",[0,28],";position:relative;top:",[0,6],";width:",[0,130],"}\n.",[1],"get-newcode-btn{background:#e5e5e5;border-radius:",[0,8],";color:#999;font-size:",[0,36],";height:",[0,88],";line-height:",[0,88],";margin-top:",[0,50],";text-align:center}\n.",[1],"get-newcode-btn.",[1],"active{background:#06c1ae;color:#fff}\n.",[1],"bind-newphone-title{color:#333;font-size:",[0,44],";margin-bottom:",[0,50],"}\n.",[1],"bind-newphone-tip{color:#333;font-size:",[0,32],";margin-bottom:",[0,10],"}\n.",[1],"code-btn{font-size:",[0,28],";margin-bottom:",[0,60],"}\n.",[1],"code-input{border-bottom:",[0,1]," solid #999;color:#333;font-size:",[0,32],";padding-bottom:",[0,10],";padding-left:",[0,5],"}\n@keyframes outterRotate{0%{transform:rotate(0)}\n100%{transform:rotate(-1turn)}\n}",],undefined,{path:"./account/account-ext/pages/change-bind-phone/index.wxss"});
}