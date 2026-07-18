$gwx_XC_100=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_100 || [];
function gz$gwx_XC_100_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_100_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'input-box'])
Z([1,false])
Z([3,'chooseQua'])
Z([3,'input-item'])
Z([3,'选择身份'])
Z([[7],[3,'qualifications']])
Z([3,'请选择您的身份（可多选）'])
Z(z[1])
Z(z[3])
Z([3,'登记人姓名'])
Z([[7],[3,'name']])
Z([3,'请输入姓名（必填）'])
Z(z[1])
Z(z[3])
Z([3,'登记人电话'])
Z([[7],[3,'idCard']])
Z([3,'请输入手机号（必填）'])
Z(z[1])
Z(z[3])
Z([3,'所属机构'])
Z([[7],[3,'photo']])
Z([3,'请输入机构名'])
Z([3,'info-box'])
Z([3,'info-span'])
Z([3,'info-text'])
Z([3,'提交信息后，本系统工作人员小清同学18912380040\n    会在48小时内与您联系，核实后完成正式登记'])
Z([3,'infoSub'])
Z([3,'info-btn'])
Z([3,'确认提交'])
Z([3,'onClose'])
Z([3,'height: 736rpx;'])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'pop-title'])
Z([3,'选择'])
Z([3,'popChoose'])
Z([3,'pop-item'])
Z([3,'教练'])
Z([3,'教练'])
Z([[6],[[7],[3,'qualificationsMap']],[1,'教练']])
Z([3,'http://qiniu.wangqiuban.cn/Fl1HZ58hoWUfLA5V4uAwhKeqClb_'])
Z([[2,'!'],[[6],[[7],[3,'qualificationsMap']],[1,'教练']]])
Z([3,'http://qiniu.wangqiuban.cn/FsOKPjForvF493SLkm1gdkp-UxF1'])
Z(z[35])
Z(z[36])
Z([3,'机构经营者'])
Z([3,'机构经营者'])
Z([[6],[[7],[3,'qualificationsMap']],[1,'机构经营者']])
Z(z[40])
Z([[2,'!'],[[6],[[7],[3,'qualificationsMap']],[1,'机构经营者']]])
Z(z[42])
Z(z[35])
Z(z[36])
Z([3,'其他'])
Z([3,'其他'])
Z([[6],[[7],[3,'qualificationsMap']],[1,'其他']])
Z(z[40])
Z([[2,'!'],[[6],[[7],[3,'qualificationsMap']],[1,'其他']]])
Z(z[42])
Z([3,'popSub'])
Z([3,'pop-btn'])
Z([3,'确定'])
Z([3,'van-toast'])
Z([[7],[3,'successShow']])
Z([3,'success-mask'])
Z([3,'http://qiniu.wangqiuban.cn/FhSZuWKHjAkO9Gbc741wBQi4q47q'])
Z([3,'success-mask-text'])
Z([3,'提交成功'])
Z([3,'backHome'])
Z([3,'success-mask-btn'])
Z([3,'返回首页'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_100_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_100_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_100=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_100=true;
var x=['./pages/ren-register/ren-register.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_100_1()
var bKQC=_n('view')
_rz(z,bKQC,'class',0,e,s,gg)
var oLQC=_n('van-cell-group')
var xMQC=_mz(z,'van-field',['center',-1,'readonly',-1,'border',1,'catchtap',1,'class',2,'label',3,'value',4,'placeholder',5],[],e,s,gg)
xMQC.rawAttr={"model:value":"{{ qualifications }}",};_(oLQC,xMQC)
var oNQC=_mz(z,'van-field',['center',-1,'border',7,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
oNQC.rawAttr={"model:value":"{{ name }}",};_(oLQC,oNQC)
var fOQC=_mz(z,'van-field',['center',-1,'border',12,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
fOQC.rawAttr={"model:value":"{{ idCard }}",};_(oLQC,fOQC)
var cPQC=_mz(z,'van-field',['center',-1,'border',17,'class',1,'label',2,'value',3,'placeholder',4],[],e,s,gg)
cPQC.rawAttr={"model:value":"{{ photo }}",};_(oLQC,cPQC)
_(bKQC,oLQC)
_(r,bKQC)
var hQQC=_n('view')
_rz(z,hQQC,'class',22,e,s,gg)
var oRQC=_n('view')
_rz(z,oRQC,'class',23,e,s,gg)
_(hQQC,oRQC)
var cSQC=_n('view')
_rz(z,cSQC,'class',24,e,s,gg)
var oTQC=_oz(z,25,e,s,gg)
_(cSQC,oTQC)
_(hQQC,cSQC)
_(r,hQQC)
var lUQC=_mz(z,'view',['catchtap',26,'class',1],[],e,s,gg)
var aVQC=_oz(z,28,e,s,gg)
_(lUQC,aVQC)
_(r,lUQC)
var tWQC=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',29,'customStyle',1,'position',2,'show',3],[],e,s,gg)
var eXQC=_n('view')
_rz(z,eXQC,'class',33,e,s,gg)
var bYQC=_oz(z,34,e,s,gg)
_(eXQC,bYQC)
_(tWQC,eXQC)
var oZQC=_mz(z,'view',['catchtap',35,'class',1,'data-value',2],[],e,s,gg)
var x1QC=_n('view')
var o2QC=_oz(z,38,e,s,gg)
_(x1QC,o2QC)
_(oZQC,x1QC)
var f3QC=_mz(z,'image',['hidden',39,'src',1],[],e,s,gg)
_(oZQC,f3QC)
var c4QC=_mz(z,'image',['hidden',41,'src',1],[],e,s,gg)
_(oZQC,c4QC)
_(tWQC,oZQC)
var h5QC=_mz(z,'view',['catchtap',43,'class',1,'data-value',2],[],e,s,gg)
var o6QC=_n('view')
var c7QC=_oz(z,46,e,s,gg)
_(o6QC,c7QC)
_(h5QC,o6QC)
var o8QC=_mz(z,'image',['hidden',47,'src',1],[],e,s,gg)
_(h5QC,o8QC)
var l9QC=_mz(z,'image',['hidden',49,'src',1],[],e,s,gg)
_(h5QC,l9QC)
_(tWQC,h5QC)
var a0QC=_mz(z,'view',['catchtap',51,'class',1,'data-value',2],[],e,s,gg)
var tARC=_n('view')
var eBRC=_oz(z,54,e,s,gg)
_(tARC,eBRC)
_(a0QC,tARC)
var bCRC=_mz(z,'image',['hidden',55,'src',1],[],e,s,gg)
_(a0QC,bCRC)
var oDRC=_mz(z,'image',['hidden',57,'src',1],[],e,s,gg)
_(a0QC,oDRC)
_(tWQC,a0QC)
var xERC=_mz(z,'view',['catchtap',59,'class',1],[],e,s,gg)
var oFRC=_oz(z,61,e,s,gg)
_(xERC,oFRC)
_(tWQC,xERC)
_(r,tWQC)
var fGRC=_n('van-toast')
_rz(z,fGRC,'id',62,e,s,gg)
_(r,fGRC)
var eJQC=_v()
_(r,eJQC)
if(_oz(z,63,e,s,gg)){eJQC.wxVkey=1
var cHRC=_n('view')
_rz(z,cHRC,'class',64,e,s,gg)
var hIRC=_n('image')
_rz(z,hIRC,'src',65,e,s,gg)
_(cHRC,hIRC)
var oJRC=_n('view')
_rz(z,oJRC,'class',66,e,s,gg)
var cKRC=_oz(z,67,e,s,gg)
_(oJRC,cKRC)
_(cHRC,oJRC)
var oLRC=_mz(z,'view',['catchtap',68,'class',1],[],e,s,gg)
var lMRC=_oz(z,70,e,s,gg)
_(oLRC,lMRC)
_(cHRC,oLRC)
_(eJQC,cHRC)
}
eJQC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_100";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_100();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ren-register/ren-register.wxml'] = [$gwx_XC_100, './pages/ren-register/ren-register.wxml'];else __wxAppCode__['pages/ren-register/ren-register.wxml'] = $gwx_XC_100( './pages/ren-register/ren-register.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ren-register/ren-register.wxss'] = setCssToHead(["body{background-color:#f8f8f8}\n.",[1],"input-box{background-color:#fff;padding-left:",[0,30],"}\n.",[1],"input-item .",[1],"van-cell{border-bottom:",[0,1]," solid #eee;height:",[0,112],";width:",[0,720],"}\n.",[1],"pop-title{background-color:#f8f8f8;color:grey;font-size:",[0,32],";font-weight:700;height:",[0,96],";-webkit-justify-content:center;justify-content:center}\n.",[1],"pop-item,.",[1],"pop-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;width:",[0,750],"}\n.",[1],"pop-item{background-color:#fff;border-bottom:",[0,1]," solid #eee;height:",[0,160],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,54],"}\n.",[1],"pop-item wx-image{height:",[0,40],";width:",[0,40],"}\n.",[1],"pop-btn{-webkit-align-items:center;align-items:center;background:linear-gradient(91deg,#39b7ff,#0080ff);border-radius:",[0,40],";bottom:",[0,16],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,80],";-webkit-justify-content:center;justify-content:center;left:",[0,30],";position:absolute;width:",[0,690],"}\n.",[1],"info-box{background-color:#f8f8f8;height:",[0,200],";position:relative;width:",[0,750],"}\n.",[1],"info-span{background-color:#39b6ff;border-radius:",[0,2],";height:",[0,24],";left:",[0,30],";position:absolute;top:",[0,33],";width:",[0,4],"}\n.",[1],"info-text{color:grey;font-size:",[0,26],";height:",[0,79],";left:",[0,50],";line-height:",[0,42],";position:absolute;top:",[0,26],";width:",[0,614],"}\n.",[1],"info-btn{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#39b7ff,#0080ff);border-radius:",[0,40],";bottom:",[0,29],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,32],";font-weight:700;height:",[0,80],";-webkit-justify-content:center;justify-content:center;left:",[0,30],";position:fixed;width:",[0,690],"}\n.",[1],"success-mask{background-color:#fff;height:100%;left:0;position:fixed;top:0;width:100%;z-index:999}\n.",[1],"success-mask wx-image{height:",[0,200],";left:",[0,275],";position:absolute;top:",[0,190],";width:",[0,200],"}\n.",[1],"success-mask-text{color:#585858;font-size:",[0,36],";font-weight:700;left:",[0,303],";position:absolute;top:",[0,416],"}\n.",[1],"success-mask-btn{-webkit-align-items:center;align-items:center;border:",[0,1]," solid #39b7ff;border-radius:",[0,40],";bottom:",[0,266],";color:#39b7ff;display:-webkit-flex;display:flex;font-size:",[0,32],";font-weight:700;height:",[0,80],";-webkit-justify-content:center;justify-content:center;left:",[0,135],";position:absolute;width:",[0,480],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/ren-register/ren-register.wxss:1:1685)",{path:"./pages/ren-register/ren-register.wxss"});
}