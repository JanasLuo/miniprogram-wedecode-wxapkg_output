$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'uploader custom-class'])
Z([3,'uploader__wrapper'])
Z([[7],[3,'file']])
Z([3,'onPreview'])
Z([3,'uploader__preview'])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'file']],[3,'tempFilePath']],[[6],[[7],[3,'file']],[3,'url']]])
Z([3,'water-top'])
Z([3,'pointer-events: none'])
Z([1,20])
Z([3,'water-text'])
Z([3,'仅限爱教练平台·教练入驻申请使用'])
Z([3,'aspectFill'])
Z(z[6])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'file']],[3,'status']],[1,'uploading']],[[2,'==='],[[6],[[7],[3,'file']],[3,'status']],[1,'failed']]])
Z([3,'uploader__mask'])
Z([[2,'==='],[[6],[[7],[3,'file']],[3,'status']],[1,'failed']])
Z([3,'uploader__failed'])
Z([3,'uploader__loading'])
Z([[7],[3,'deletable']])
Z([3,'onDeleteFile'])
Z([3,'uploader__preview-delete'])
Z([3,'uploader__preview-delete-icon'])
Z([3,'cross'])
Z([3,'onChooseMedia'])
Z([3,'uploader__upload'])
Z([[2,'==='],[[7],[3,'type']],[1,'Front']])
Z([3,'/miniprogram/identity-front.jpg'])
Z([[2,'==='],[[7],[3,'type']],[1,'Back']])
Z([3,'/miniprogram/identity-back.jpg'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./business-component/UploaderIdentity/UploaderIdentity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',1,e,s,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,2,e,s,gg)){cJD.wxVkey=1
var hKD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,6,e,s,gg)){oLD.wxVkey=1
var lOD=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var aPD=_v()
_(lOD,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_n('view')
_rz(z,oVD,'class',10,bSD,eRD,gg)
var fWD=_oz(z,11,bSD,eRD,gg)
_(oVD,fWD)
_(oTD,oVD)
return oTD
}
aPD.wxXCkey=2
_2z(z,9,tQD,e,s,gg,aPD,'item','index','')
_(oLD,lOD)
}
var cXD=_mz(z,'image',['mode',12,'src',1],[],e,s,gg)
_(hKD,cXD)
var cMD=_v()
_(hKD,cMD)
if(_oz(z,14,e,s,gg)){cMD.wxVkey=1
var hYD=_n('view')
_rz(z,hYD,'class',15,e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,16,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',17,e,s,gg)
_(oZD,c1D)
}
else{oZD.wxVkey=2
var o2D=_n('view')
_rz(z,o2D,'class',18,e,s,gg)
_(oZD,o2D)
}
oZD.wxXCkey=1
_(cMD,hYD)
}
var oND=_v()
_(hKD,oND)
if(_oz(z,19,e,s,gg)){oND.wxVkey=1
var l3D=_mz(z,'view',['catch:tap',20,'class',1],[],e,s,gg)
var a4D=_mz(z,'van-icon',['class',22,'name',1],[],e,s,gg)
_(l3D,a4D)
_(oND,l3D)
}
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
oND.wxXCkey=3
_(cJD,hKD)
}
else{cJD.wxVkey=2
var t5D=_mz(z,'view',['bind:tap',24,'class',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,26,e,s,gg)){e6D.wxVkey=1
var o8D=_n('oss-image')
_rz(z,o8D,'url',27,e,s,gg)
_(e6D,o8D)
}
var b7D=_v()
_(t5D,b7D)
if(_oz(z,28,e,s,gg)){b7D.wxVkey=1
var x9D=_n('oss-image')
_rz(z,x9D,'url',29,e,s,gg)
_(b7D,x9D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
b7D.wxXCkey=3
_(cJD,t5D)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
cJD.wxXCkey=3
_(oHD,fID)
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['business-component/UploaderIdentity/UploaderIdentity.wxml'] = [$gwx_XC_4, './business-component/UploaderIdentity/UploaderIdentity.wxml'];else __wxAppCode__['business-component/UploaderIdentity/UploaderIdentity.wxml'] = $gwx_XC_4( './business-component/UploaderIdentity/UploaderIdentity.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['business-component/UploaderIdentity/UploaderIdentity.wxss'] = setCssToHead([".",[1],"uploader{background-color:var(--ajl-BG-1);display:inline-block;height:",[0,330],";position:relative;width:100%}\n.",[1],"uploader__wrapper{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;height:100%;width:100%}\n.",[1],"uploader__preview{overflow:hidden;position:relative}\n.",[1],"uploader__preview,.",[1],"uploader__preview wx-image{height:100%;width:100%}\n.",[1],"uploader__preview-delete{-webkit-align-items:center;align-items:center;background-color:rgba(0,0,0,.7);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,42],";-webkit-justify-content:center;justify-content:center;position:absolute;right:0;top:0;width:",[0,42],"}\n.",[1],"uploader__preview-delete-icon{color:#fff;font-size:",[0,24],"}\n.",[1],"uploader__upload{background-color:#ededed;box-sizing:border-box}\n.",[1],"uploader__upload,.",[1],"uploader__upload-slot{height:100%;width:100%}\n.",[1],"uploader__upload-slot:empty{display:none}\n.",[1],"uploader__upload-slot:not(:empty) + .",[1],"uploader__upload-default{display:none!important}\n.",[1],"uploader__upload-default{height:100%;width:100%}\n.",[1],"uploader__mask,.",[1],"uploader__upload-default{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"uploader__mask{background-color:rgba(0,0,0,.5);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"uploader__video-play{background:rgba(0,0,0,.38);border-radius:50%;height:",[0,80],";vertical-align:middle;width:",[0,80],"}\n.",[1],"uploader__mask-video,.",[1],"uploader__video-play{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"uploader__mask-video{bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"uploader__mask-message{color:#fff;font-size:1em;margin-top:",[0,8],"}\n.",[1],"uploader__loading{color:#606060;-webkit-mask:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2780\x27 height\x3d\x2780\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cdefs%3E%3ClinearGradient x1\x3d\x2794.087%25\x27 y1\x3d\x270%25\x27 x2\x3d\x2794.087%25\x27 y2\x3d\x2790.559%25\x27 id\x3d\x27a\x27%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x270\x27 offset\x3d\x270%25\x27/%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x27.3\x27 offset\x3d\x27100%25\x27/%3E%3C/linearGradient%3E%3ClinearGradient x1\x3d\x27100%25\x27 y1\x3d\x278.674%25\x27 x2\x3d\x27100%25\x27 y2\x3d\x2790.629%25\x27 id\x3d\x27b\x27%3E%3Cstop stop-color\x3d\x27%23606060\x27 offset\x3d\x270%25\x27/%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x27.3\x27 offset\x3d\x27100%25\x27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill\x3d\x27none\x27 fill-rule\x3d\x27evenodd\x27 opacity\x3d\x27.9\x27%3E%3Cpath d\x3d\x27M40 0c22.091 0 40 17.909 40 40S62.091 80 40 80v-7c18.225 0 33-14.775 33-33S58.225 7 40 7V0Z\x27 fill\x3d\x27url(%23a)\x27/%3E%3Cpath d\x3d\x27M40 0v7C21.775 7 7 21.775 7 40s14.775 33 33 33v7C17.909 80 0 62.091 0 40S17.909 0 40 0Z\x27 fill\x3d\x27url(%23b)\x27/%3E%3Ccircle fill\x3d\x27%23606060\x27 cx\x3d\x2740.5\x27 cy\x3d\x273.5\x27 r\x3d\x273.5\x27/%3E%3CanimateTransform attributeName\x3d\x27transform\x27 begin\x3d\x270s\x27 dur\x3d\x271s\x27 type\x3d\x27rotate\x27 values\x3d\x270 40 40;360 40 40\x27 repeatCount\x3d\x27indefinite\x27/%3E%3C/g%3E%3C/svg%3E\x22) 0 0 no-repeat;mask:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2780\x27 height\x3d\x2780\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cdefs%3E%3ClinearGradient x1\x3d\x2794.087%25\x27 y1\x3d\x270%25\x27 x2\x3d\x2794.087%25\x27 y2\x3d\x2790.559%25\x27 id\x3d\x27a\x27%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x270\x27 offset\x3d\x270%25\x27/%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x27.3\x27 offset\x3d\x27100%25\x27/%3E%3C/linearGradient%3E%3ClinearGradient x1\x3d\x27100%25\x27 y1\x3d\x278.674%25\x27 x2\x3d\x27100%25\x27 y2\x3d\x2790.629%25\x27 id\x3d\x27b\x27%3E%3Cstop stop-color\x3d\x27%23606060\x27 offset\x3d\x270%25\x27/%3E%3Cstop stop-color\x3d\x27%23606060\x27 stop-opacity\x3d\x27.3\x27 offset\x3d\x27100%25\x27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill\x3d\x27none\x27 fill-rule\x3d\x27evenodd\x27 opacity\x3d\x27.9\x27%3E%3Cpath d\x3d\x27M40 0c22.091 0 40 17.909 40 40S62.091 80 40 80v-7c18.225 0 33-14.775 33-33S58.225 7 40 7V0Z\x27 fill\x3d\x27url(%23a)\x27/%3E%3Cpath d\x3d\x27M40 0v7C21.775 7 7 21.775 7 40s14.775 33 33 33v7C17.909 80 0 62.091 0 40S17.909 0 40 0Z\x27 fill\x3d\x27url(%23b)\x27/%3E%3Ccircle fill\x3d\x27%23606060\x27 cx\x3d\x2740.5\x27 cy\x3d\x273.5\x27 r\x3d\x273.5\x27/%3E%3CanimateTransform attributeName\x3d\x27transform\x27 begin\x3d\x270s\x27 dur\x3d\x271s\x27 type\x3d\x27rotate\x27 values\x3d\x270 40 40;360 40 40\x27 repeatCount\x3d\x27indefinite\x27/%3E%3C/g%3E%3C/svg%3E\x22) 0 0 no-repeat;-webkit-mask-size:cover;mask-size:cover}\n.",[1],"uploader__failed,.",[1],"uploader__loading{background-color:currentColor;display:inline-block;font-size:",[0,60],";height:1em;vertical-align:middle;width:1em}\n.",[1],"uploader__failed{color:#fa5151;-webkit-mask-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2724\x27 height\x3d\x2724\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-.763-15.864.11 7.596h1.305l.11-7.596h-1.525zm.759 10.967c.512 0 .902-.383.902-.882 0-.5-.39-.882-.902-.882a.878.878 0 0 0-.896.882c0 .499.396.882.896.882z\x27/%3E%3C/svg%3E\x22);mask-image:url(\x22data:image/svg+xml;charset\x3dutf-8,%3Csvg width\x3d\x2724\x27 height\x3d\x2724\x27 xmlns\x3d\x27http://www.w3.org/2000/svg\x27%3E%3Cpath d\x3d\x27M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-.763-15.864.11 7.596h1.305l.11-7.596h-1.525zm.759 10.967c.512 0 .902-.383.902-.882 0-.5-.39-.882-.902-.882a.878.878 0 0 0-.896.882c0 .499.396.882.896.882z\x27/%3E%3C/svg%3E\x22);-webkit-mask-position:50% 50%;mask-position:50% 50%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:100%;mask-size:100%}\n.",[1],"water-top{bottom:0;left:0;overflow:hidden;position:absolute;right:0;top:-10vh;-webkit-transform:rotate(325deg);transform:rotate(325deg);z-index:5}\n.",[1],"water-top .",[1],"water-text{color:#666;float:left;font-size:",[0,14],";margin:",[0,40]," 0;opacity:.3;text-align:center;width:",[0,200],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./business-component/UploaderIdentity/UploaderIdentity.wxss:1:313)",{path:"./business-component/UploaderIdentity/UploaderIdentity.wxss"});
}