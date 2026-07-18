$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'填写反馈内容'])
Z([3,'bg'])
Z([3,'content'])
Z([1,true])
Z([3,'handleInput'])
Z([3,'textarea'])
Z([3,'写下您的反馈内容或建议，我们会尽快优化'])
Z([3,'images-wrap'])
Z([[7],[3,'_images']])
Z([3,'image-item-wrap'])
Z([a,[3,'margin-right:'],[[2,'?:'],[[2,'=='],[[2,'%'],[[7],[3,'index']],[1,4]],[1,3]],[1,'0'],[1,'15rpx;']]])
Z([3,'handlePreviewImage'])
Z([3,'image-item'])
Z([[7],[3,'index']])
Z([3,'aspectFill'])
Z([[7],[3,'item']])
Z([3,'handleImageDel'])
Z([3,'image-item-del'])
Z(z[13])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01TtlFLt1VPuteUyGrv_!!6000000002646-2-tps-72-72.png'])
Z([3,'handleAlbum'])
Z([3,'upload-image'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01kOgtNL1eMYX8z8bsr_!!6000000003857-2-tps-240-240.png'])
Z([3,'handleConfirm'])
Z([3,'btn'])
Z([3,'确认提交'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./sub-package-other/pages/feedback/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var tEB=_n('navbar')
_rz(z,tEB,'title',0,e,s,gg)
_(r,tEB)
var eFB=_n('view')
_rz(z,eFB,'class',1,e,s,gg)
var bGB=_n('view')
_rz(z,bGB,'class',2,e,s,gg)
var oHB=_mz(z,'textarea',['autoFocus',3,'bindinput',1,'class',2,'placeholder',3],[],e,s,gg)
_(bGB,oHB)
var xIB=_n('view')
_rz(z,xIB,'class',7,e,s,gg)
var oJB=_v()
_(xIB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_mz(z,'view',['class',9,'style',1],[],hMB,cLB,gg)
var lQB=_mz(z,'image',['bindtap',11,'class',1,'data-index',2,'mode',3,'src',4],[],hMB,cLB,gg)
_(oPB,lQB)
var aRB=_mz(z,'image',['bindtap',16,'class',1,'data-index',2,'src',3],[],hMB,cLB,gg)
_(oPB,aRB)
_(oNB,oPB)
return oNB
}
oJB.wxXCkey=2
_2z(z,8,fKB,e,s,gg,oJB,'item','index','')
var tSB=_mz(z,'image',['bindtap',20,'class',1,'src',2],[],e,s,gg)
_(xIB,tSB)
_(bGB,xIB)
var eTB=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var bUB=_oz(z,25,e,s,gg)
_(eTB,bUB)
_(bGB,eTB)
_(eFB,bGB)
_(r,eFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-other/pages/feedback/index.wxml'] = [$gwx4_XC_1, './sub-package-other/pages/feedback/index.wxml'];else __wxAppCode__['sub-package-other/pages/feedback/index.wxml'] = $gwx4_XC_1( './sub-package-other/pages/feedback/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-package-other/pages/feedback/index.wxss'] = setCssToHead([".",[1],"bg{height:100vh;width:",[0,750],"}\n.",[1],"bg,.",[1],"bg .",[1],"content{background-color:#fff}\n.",[1],"bg .",[1],"content{padding:",[0,30],"}\n.",[1],"bg .",[1],"content .",[1],"textarea{font-size:",[0,28],";height:",[0,164],";width:",[0,686],"}\n.",[1],"bg .",[1],"content .",[1],"images-wrap{display:flex;flex-wrap:wrap;margin-bottom:",[0,32],";margin-top:",[0,32],";width:",[0,686],"}\n.",[1],"bg .",[1],"content .",[1],"image-item-wrap{height:",[0,160],";margin-top:",[0,16],";position:relative;width:",[0,160],"}\n.",[1],"bg .",[1],"content .",[1],"image-item{border-radius:",[0,16],";height:",[0,160],";width:",[0,160],"}\n.",[1],"bg .",[1],"content .",[1],"image-item-del{height:",[0,48],";position:absolute;right:0;top:0;width:",[0,48],"}\n.",[1],"bg .",[1],"content .",[1],"upload-image{height:",[0,160],";margin-top:",[0,16],";width:",[0,160],"}\n.",[1],"bg .",[1],"content .",[1],"btn{background-color:#ffe60f;border-radius:",[0,40],";color:#1f1f1f;font-size:",[0,32],";font-weight:500;height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,686],"}\n",],undefined,{path:"./sub-package-other/pages/feedback/index.wxss"});
}