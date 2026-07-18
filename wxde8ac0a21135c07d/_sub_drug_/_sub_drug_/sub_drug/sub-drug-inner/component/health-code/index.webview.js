$gwx59_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_21 || [];
function gz$gwx59_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'code-wrapper'])
Z([3,'code-header'])
Z([3,'code-title'])
Z([a,[3,'上传'],[[7],[3,'healthcodeTitle']]])
Z([3,'handleExampleClick'])
Z([3,'code-example'])
Z([3,'code-example-img'])
Z([3,'https://p0.meituan.net/scarlett/c750f0595722a17f38d62c45dab527a2705.png'])
Z([3,'code-example-text'])
Z([3,'查看示例'])
Z([3,'code-desc'])
Z([a,[3,'请上传当地'],z[3][2],[3,'截图，须与用药人一致且在有效期内']])
Z([3,'code-img-wrapper'])
Z([[7],[3,'needHealthcode']])
Z([3,'code-img-inner code-img-spec'])
Z([[7],[3,'addTxt']])
Z([3,'onDiagnosePhotoDel'])
Z([3,'onUploadClick'])
Z([3,'onDiagnosePhotoUpload'])
Z([[7],[3,'healthCheckStatus']])
Z([3,'health'])
Z([[7],[3,'healthUploadLoading']])
Z(z[13])
Z([[7],[3,'health_code_img']])
Z([[7],[3,'retry']])
Z([[7],[3,'needRoutecode']])
Z([3,'code-img-inner'])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[7],[3,'routeCheckStatus']])
Z([3,'route'])
Z([[7],[3,'routeUploadLoading']])
Z(z[25])
Z([[7],[3,'route_code_img']])
Z(z[24])
Z([3,'fail-reason-wrapper'])
Z([[7],[3,'healthCodeErrorCode']])
Z([3,'code-reason'])
Z([a,[[7],[3,'healthCodeErrorMsg']]])
Z([[7],[3,'routeCodeErrorCode']])
Z(z[39])
Z([a,[[7],[3,'routeCodeErrorMsg']]])
Z([[7],[3,'showExamplePopup']])
Z([3,'direction-container'])
Z([3,'direction-mask'])
Z([3,'direction-content'])
Z([3,'desc-title'])
Z([3,'操作说明'])
Z([3,'desc-img-wrapper'])
Z([3,'desc-img'])
Z([[7],[3,'healthcodeDemo']])
Z([3,'closeExamplePopup'])
Z([3,'desc-confirm'])
Z([3,'好的'])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_21=true;
var x=['./sub_drug/sub-drug-inner/component/health-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_21_1()
var c7S=_n('view')
_rz(z,c7S,'class',0,e,s,gg)
var l9S=_n('view')
_rz(z,l9S,'class',1,e,s,gg)
var a0S=_n('view')
_rz(z,a0S,'class',2,e,s,gg)
var tAT=_oz(z,3,e,s,gg)
_(a0S,tAT)
_(l9S,a0S)
var eBT=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var bCT=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(eBT,bCT)
var oDT=_n('view')
_rz(z,oDT,'class',8,e,s,gg)
var xET=_oz(z,9,e,s,gg)
_(oDT,xET)
_(eBT,oDT)
_(l9S,eBT)
_(c7S,l9S)
var oFT=_n('view')
_rz(z,oFT,'class',10,e,s,gg)
var fGT=_oz(z,11,e,s,gg)
_(oFT,fGT)
_(c7S,oFT)
var cHT=_n('view')
_rz(z,cHT,'class',12,e,s,gg)
var hIT=_v()
_(cHT,hIT)
if(_oz(z,13,e,s,gg)){hIT.wxVkey=1
var cKT=_n('view')
_rz(z,cKT,'class',14,e,s,gg)
var oLT=_mz(z,'upload',['addTxt',15,'binddel',1,'bindonUploadClick',2,'bindupload',3,'checkStatus',4,'data-codetype',5,'loading',6,'needHealthcode',7,'pic',8,'retry',9],[],e,s,gg)
_(cKT,oLT)
_(hIT,cKT)
}
var oJT=_v()
_(cHT,oJT)
if(_oz(z,25,e,s,gg)){oJT.wxVkey=1
var lMT=_n('view')
_rz(z,lMT,'class',26,e,s,gg)
var aNT=_mz(z,'upload',['addTxt',27,'binddel',1,'bindonUploadClick',2,'bindupload',3,'checkStatus',4,'data-codetype',5,'loading',6,'needRoutecode',7,'pic',8,'retry',9],[],e,s,gg)
_(lMT,aNT)
_(oJT,lMT)
}
hIT.wxXCkey=1
hIT.wxXCkey=3
oJT.wxXCkey=1
oJT.wxXCkey=3
_(c7S,cHT)
var tOT=_n('view')
_rz(z,tOT,'class',37,e,s,gg)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,38,e,s,gg)){ePT.wxVkey=1
var oRT=_n('view')
_rz(z,oRT,'class',39,e,s,gg)
var xST=_oz(z,40,e,s,gg)
_(oRT,xST)
_(ePT,oRT)
}
var bQT=_v()
_(tOT,bQT)
if(_oz(z,41,e,s,gg)){bQT.wxVkey=1
var oTT=_n('view')
_rz(z,oTT,'class',42,e,s,gg)
var fUT=_oz(z,43,e,s,gg)
_(oTT,fUT)
_(bQT,oTT)
}
ePT.wxXCkey=1
bQT.wxXCkey=1
_(c7S,tOT)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,44,e,s,gg)){o8S.wxVkey=1
var cVT=_n('view')
_rz(z,cVT,'class',45,e,s,gg)
var hWT=_n('view')
_rz(z,hWT,'class',46,e,s,gg)
_(cVT,hWT)
var oXT=_n('view')
_rz(z,oXT,'class',47,e,s,gg)
var cYT=_n('view')
_rz(z,cYT,'class',48,e,s,gg)
var oZT=_oz(z,49,e,s,gg)
_(cYT,oZT)
_(oXT,cYT)
var l1T=_n('view')
_rz(z,l1T,'class',50,e,s,gg)
var a2T=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(l1T,a2T)
_(oXT,l1T)
var t3T=_mz(z,'view',['bindtap',53,'class',1],[],e,s,gg)
var e4T=_oz(z,55,e,s,gg)
_(t3T,e4T)
_(oXT,t3T)
_(cVT,oXT)
_(o8S,cVT)
}
o8S.wxXCkey=1
o8S.wxXCkey=3
_(r,c7S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/component/health-code/index.wxml'] = [$gwx59_XC_21, './sub_drug/sub-drug-inner/component/health-code/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/component/health-code/index.wxml'] = $gwx59_XC_21( './sub_drug/sub-drug-inner/component/health-code/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_drug/sub-drug-inner/component/health-code/index.wxss'] = setCssToHead([".",[1],"code-wrapper{padding-top:",[0,32],"}\n.",[1],"code-header{color:#222426;display:flex;justify-content:space-between;margin-bottom:",[0,16],"}\n.",[1],"code-title{font-size:",[0,28],";font-weight:500;letter-spacing:",[0,.4],";line-height:",[0,28],"}\n.",[1],"code-example{align-items:center;display:flex;justify-content:space-between}\n.",[1],"code-example-img{border-radius:",[0,4],";height:",[0,20],";margin-right:",[0,8],";width:",[0,20],"}\n.",[1],"code-example-text{font-weight:500}\n.",[1],"code-desc,.",[1],"code-example-text{font-size:",[0,24],";letter-spacing:",[0,.34],"}\n.",[1],"code-desc{color:#bcbcbd;font-weight:400;line-height:",[0,30],";margin-bottom:",[0,24],"}\n.",[1],"code-img-wrapper{display:flex;margin:",[0,16]," 0 ",[0,24],"}\n.",[1],"code-img-inner,.",[1],"diagnose-item{border-radius:",[0,12],";overflow:hidden}\n.",[1],"diagnose-item{margin-right:",[0,9],"}\n.",[1],"code-img-spec{margin-right:",[0,16],"}\n.",[1],"code-reason{color:#fe765a;font-size:",[0,24],";font-weight:400;letter-spacing:",[0,.34],";line-height:",[0,30],"}\n.",[1],"direction-container{height:100%;left:0;position:fixed;top:0;width:100%;z-index:100}\n.",[1],"direction-mask{background:#000;height:100%;opacity:.7;width:100%}\n.",[1],"direction-content{background:#fff;border-radius:",[0,24],";height:",[0,941],";left:50%;overflow:hidden;position:absolute;top:50%;transform:translate(-50%,-50%);width:",[0,620],"}\n.",[1],"desc-title{color:#222426;font-size:",[0,32],";font-weight:500;left:",[0,246],";line-height:",[0,40],";position:absolute;top:",[0,32],"}\n.",[1],"desc-img-wrapper{height:",[0,693],";left:",[0,56],";position:absolute;top:",[0,104],";width:",[0,508],"}\n.",[1],"desc-img{height:100%;width:100%}\n.",[1],"desc-confirm{align-items:center;background-image:linear-gradient(-45deg,#ffc34d,#ffe14d);border-radius:",[0,12],";color:#222426;display:flex;font-size:",[0,28],";font-weight:500;height:",[0,80],";justify-content:center;left:",[0,24],";line-height:",[0,40],";position:absolute;top:",[0,829],";width:",[0,572],"}\n",],undefined,{path:"./sub_drug/sub-drug-inner/component/health-code/index.wxss"});
}