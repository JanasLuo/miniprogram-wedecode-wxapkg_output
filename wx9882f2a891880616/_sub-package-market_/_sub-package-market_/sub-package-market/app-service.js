var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-package-market/pages/aoi/components/select-drawer/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/aoi/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","loading":"../../../components/loading/index","drawer":"../../../components/drawer/index","half-screen-login":"../../../sub-package-comp/comp-list/mini-app-halfscreen-login-component/index","appear":"../../../components/appear/index","select-drawer":"./components/select-drawer/index"},"componentPlaceholder":{"half-screen-login":"view"}};
		__wxAppCode__['sub-package-market/pages/assistant-detail/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","fish-image":"../../../components/fish-image/index","page-loading":"../../../components/page-loading/index","page-error":"../../../components/page-error/index","drawer":"../../../components/drawer/index","half-screen-login":"../../../sub-package-comp/comp-list/mini-app-halfscreen-login-component/index"},"componentPlaceholder":{"half-screen-login":"view"}};
		__wxAppCode__['sub-package-market/pages/assistant-qrcode/barrage/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/assistant-qrcode/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","page-loading":"../../../components/page-loading/index","page-error":"../../../components/page-error/index","drawer":"../../../components/drawer/index","appear":"../../../components/appear/index","barrage":"./barrage/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-publisher/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","fish-image":"../../../components/fish-image/index","half-screen-login":"../../../sub-package-comp/comp-list/mini-app-halfscreen-login-component/index","appear":"../../../components/appear/index"},"componentPlaceholder":{"half-screen-login":"view"}};
		__wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/filter/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/item/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-recommend-square/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","fish-image":"../../../components/fish-image/index","filter":"./components/filter/index","item":"./components/item/index","loading":"../../../components/loading/index","appear":"../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../../components/fish-image/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/edit-drawer/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../../components/fish-image/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/filter/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/item/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/publish-items-drawer/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../../components/fish-image/index","drawer":"../../../../../components/drawer/index","appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/components/publish-success-drawer/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../../components/fish-image/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/buyer-square/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","fish-image":"../../../components/fish-image/index","filter":"./components/filter/index","item":"./components/item/index","publish-success-drawer":"./components/publish-success-drawer/index","edit-drawer":"./components/edit-drawer/index","publish-items-drawer":"./components/publish-items-drawer/index","confirm-delete-drawer":"./components/delete-confirm-drawer/index","loading":"../../../components/loading/index","appear":"../../../components/appear/index","half-screen-login":"../../../sub-package-comp/comp-list/mini-app-halfscreen-login-component/index"},"componentPlaceholder":{"half-screen-login":"view"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/banner/index.json'] = {"component":true,"usingComponents":{"fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/filter/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/get-items-drawer/index.json'] = {"component":true,"usingComponents":{"drawer":"../../../../../components/common-drawer/index","appear":"../../../../../components/appear/index","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/guide/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","t-overlay":"../../../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/item/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/main-button/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/old-banner/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/old-item/index.json'] = {"component":true,"usingComponents":{"t-overlay":"../../../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/old-main-button/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/select-list/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/components/subscribe-drawer/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-market/pages/group-shelf/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","loading":"../../../components/loading/index","drawer":"../../../components/drawer/index","item":"./components/item/index","banner":"./components/banner/index","half-screen-login":"../../../sub-package-comp/comp-list/mini-app-halfscreen-login-component/index","luxury-group-shelf-banner":"../../../sub-package-comp/comp-list/luxury/luxury-group-shelf-banner/index","appear":"../../../components/appear/index","main-button":"./components/main-button/index","guide":"./components/guide/index","select-list":"./components/select-list/index","subscribe-drawer":"./components/subscribe-drawer/index","filter":"./components/filter/index","old-banner":"./components/old-banner/index","old-item":"./components/old-item/index","old-main-button":"./components/old-main-button/index","fish-image":"../../../components/fish-image/index","get-items-drawer":"./components/get-items-drawer/index"},"componentPlaceholder":{"half-screen-login":"view","luxury-group-shelf-banner":"view"},"enablePullDownRefresh":true};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx3();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-market/mor.c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7714],{rjXF:function(N,_,U){var O;U.d(_,{_:function(){return O}}),function(N){N.UNLOGIN="UNLOGIN",N.UNLOGIN_IS_ABUNDANT_SUPPLY="UNLOGIN_IS_ABUNDANT_SUPPLY",N.UNSUB="UNSUB",N.SHARE="SHARE",N.NOT_IN_GROUP="NOT_IN_GROUP",N.NOT_IN_ALL_GROUP="NOT_IN_ALL_GROUP"}(O||(O={}))}}]);
},{isPage:false,isComponent:false,currentFile:'sub-package-market/mor.c.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-market/mor.i.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./mor.v.js"),require("./mor.c.js");
},{isPage:false,isComponent:false,currentFile:'sub-package-market/mor.i.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-market/mor.v.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[9080],{XGrW:function(r){var n={utf8:{stringToBytes:function(r){return n.bin.stringToBytes(unescape(encodeURIComponent(r)))},bytesToString:function(r){return decodeURIComponent(escape(n.bin.bytesToString(r)))}},bin:{stringToBytes:function(r){for(var n=[],t=0;t<r.length;t++)n.push(255&r.charCodeAt(t));return n},bytesToString:function(r){for(var n=[],t=0;t<r.length;t++)n.push(String.fromCharCode(r[t]));return n.join("")}}};r.exports=n},fHLu:function(r){var n,t;n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",t={rotl:function(r,n){return r<<n|r>>>32-n},rotr:function(r,n){return r<<32-n|r>>>n},endian:function(r){if(r.constructor==Number)return 16711935&t.rotl(r,8)|4278255360&t.rotl(r,24);for(var n=0;n<r.length;n++)r[n]=t.endian(r[n]);return r},randomBytes:function(r){for(var n=[];r>0;r--)n.push(Math.floor(256*Math.random()));return n},bytesToWords:function(r){for(var n=[],t=0,o=0;t<r.length;t++,o+=8)n[o>>>5]|=r[t]<<24-o%32;return n},wordsToBytes:function(r){for(var n=[],t=0;t<32*r.length;t+=8)n.push(r[t>>>5]>>>24-t%32&255);return n},bytesToHex:function(r){for(var n=[],t=0;t<r.length;t++)n.push((r[t]>>>4).toString(16)),n.push((15&r[t]).toString(16));return n.join("")},hexToBytes:function(r){for(var n=[],t=0;t<r.length;t+=2)n.push(parseInt(r.substr(t,2),16));return n},bytesToBase64:function(r){for(var t=[],o=0;o<r.length;o+=3)for(var e=r[o]<<16|r[o+1]<<8|r[o+2],u=0;u<4;u++)8*o+6*u<=8*r.length?t.push(n.charAt(e>>>6*(3-u)&63)):t.push("=");return t.join("")},base64ToBytes:function(r){r=r.replace(/[^A-Z0-9+\/]/gi,"");for(var t=[],o=0,e=0;o<r.length;e=++o%4)0!=e&&t.push((n.indexOf(r.charAt(o-1))&Math.pow(2,-2*e+8)-1)<<2*e|n.indexOf(r.charAt(o))>>>6-2*e);return t}},r.exports=t},"8Wab":function(r){function n(r){return!!r.constructor&&"function"==typeof r.constructor.isBuffer&&r.constructor.isBuffer(r)}r.exports=function(r){return null!=r&&(n(r)||function(r){return"function"==typeof r.readFloatLE&&"function"==typeof r.slice&&n(r.slice(0,0))}(r)||!!r._isBuffer)}},xcDa:function(r,n,t){var o,e,u,i,s;o=t("fHLu"),e=t("XGrW").utf8,u=t("8Wab"),i=t("XGrW").bin,(s=function(r,n){r.constructor==String?r=n&&"binary"===n.encoding?i.stringToBytes(r):e.stringToBytes(r):u(r)?r=Array.prototype.slice.call(r,0):Array.isArray(r)||r.constructor===Uint8Array||(r=r.toString());for(var t=o.bytesToWords(r),f=8*r.length,c=1732584193,a=-271733879,h=-1732584194,g=271733878,l=0;l<t.length;l++)t[l]=16711935&(t[l]<<8|t[l]>>>24)|4278255360&(t[l]<<24|t[l]>>>8);t[f>>>5]|=128<<f%32,t[14+(f+64>>>9<<4)]=f;var y=s._ff,p=s._gg,v=s._hh,d=s._ii;for(l=0;l<t.length;l+=16){var b=c,T=a,B=h,x=g;c=y(c,a,h,g,t[l+0],7,-680876936),g=y(g,c,a,h,t[l+1],12,-389564586),h=y(h,g,c,a,t[l+2],17,606105819),a=y(a,h,g,c,t[l+3],22,-1044525330),c=y(c,a,h,g,t[l+4],7,-176418897),g=y(g,c,a,h,t[l+5],12,1200080426),h=y(h,g,c,a,t[l+6],17,-1473231341),a=y(a,h,g,c,t[l+7],22,-45705983),c=y(c,a,h,g,t[l+8],7,1770035416),g=y(g,c,a,h,t[l+9],12,-1958414417),h=y(h,g,c,a,t[l+10],17,-42063),a=y(a,h,g,c,t[l+11],22,-1990404162),c=y(c,a,h,g,t[l+12],7,1804603682),g=y(g,c,a,h,t[l+13],12,-40341101),h=y(h,g,c,a,t[l+14],17,-1502002290),c=p(c,a=y(a,h,g,c,t[l+15],22,1236535329),h,g,t[l+1],5,-165796510),g=p(g,c,a,h,t[l+6],9,-1069501632),h=p(h,g,c,a,t[l+11],14,643717713),a=p(a,h,g,c,t[l+0],20,-373897302),c=p(c,a,h,g,t[l+5],5,-701558691),g=p(g,c,a,h,t[l+10],9,38016083),h=p(h,g,c,a,t[l+15],14,-660478335),a=p(a,h,g,c,t[l+4],20,-405537848),c=p(c,a,h,g,t[l+9],5,568446438),g=p(g,c,a,h,t[l+14],9,-1019803690),h=p(h,g,c,a,t[l+3],14,-187363961),a=p(a,h,g,c,t[l+8],20,1163531501),c=p(c,a,h,g,t[l+13],5,-1444681467),g=p(g,c,a,h,t[l+2],9,-51403784),h=p(h,g,c,a,t[l+7],14,1735328473),c=v(c,a=p(a,h,g,c,t[l+12],20,-1926607734),h,g,t[l+5],4,-378558),g=v(g,c,a,h,t[l+8],11,-2022574463),h=v(h,g,c,a,t[l+11],16,1839030562),a=v(a,h,g,c,t[l+14],23,-35309556),c=v(c,a,h,g,t[l+1],4,-1530992060),g=v(g,c,a,h,t[l+4],11,1272893353),h=v(h,g,c,a,t[l+7],16,-155497632),a=v(a,h,g,c,t[l+10],23,-1094730640),c=v(c,a,h,g,t[l+13],4,681279174),g=v(g,c,a,h,t[l+0],11,-358537222),h=v(h,g,c,a,t[l+3],16,-722521979),a=v(a,h,g,c,t[l+6],23,76029189),c=v(c,a,h,g,t[l+9],4,-640364487),g=v(g,c,a,h,t[l+12],11,-421815835),h=v(h,g,c,a,t[l+15],16,530742520),c=d(c,a=v(a,h,g,c,t[l+2],23,-995338651),h,g,t[l+0],6,-198630844),g=d(g,c,a,h,t[l+7],10,1126891415),h=d(h,g,c,a,t[l+14],15,-1416354905),a=d(a,h,g,c,t[l+5],21,-57434055),c=d(c,a,h,g,t[l+12],6,1700485571),g=d(g,c,a,h,t[l+3],10,-1894986606),h=d(h,g,c,a,t[l+10],15,-1051523),a=d(a,h,g,c,t[l+1],21,-2054922799),c=d(c,a,h,g,t[l+8],6,1873313359),g=d(g,c,a,h,t[l+15],10,-30611744),h=d(h,g,c,a,t[l+6],15,-1560198380),a=d(a,h,g,c,t[l+13],21,1309151649),c=d(c,a,h,g,t[l+4],6,-145523070),g=d(g,c,a,h,t[l+11],10,-1120210379),h=d(h,g,c,a,t[l+2],15,718787259),a=d(a,h,g,c,t[l+9],21,-343485551),c=c+b>>>0,a=a+T>>>0,h=h+B>>>0,g=g+x>>>0}return o.endian([c,a,h,g])})._ff=function(r,n,t,o,e,u,i){var s=r+(n&t|~n&o)+(e>>>0)+i;return(s<<u|s>>>32-u)+n},s._gg=function(r,n,t,o,e,u,i){var s=r+(n&o|t&~o)+(e>>>0)+i;return(s<<u|s>>>32-u)+n},s._hh=function(r,n,t,o,e,u,i){var s=r+(n^t^o)+(e>>>0)+i;return(s<<u|s>>>32-u)+n},s._ii=function(r,n,t,o,e,u,i){var s=r+(t^(n|~o))+(e>>>0)+i;return(s<<u|s>>>32-u)+n},s._blocksize=16,s._digestsize=16,r.exports=function(r,n){if(null==r)throw new Error("Illegal argument "+r);var t=o.wordsToBytes(s(r,n));return n&&n.asBytes?t:n&&n.asString?i.bytesToString(t):o.bytesToHex(t)}}}]);
},{isPage:false,isComponent:false,currentFile:'sub-package-market/mor.v.js'});$gwx3_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_0 || [];
function gz$gwx3_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseAoiDrawer'])
Z([3,'comp-select-drawer'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_0=true;
var x=['./sub-package-market/pages/aoi/components/select-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_0_1()
var oB=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var xC=_n('appear')
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/aoi/components/select-drawer/index.wxml'] = [$gwx3_XC_0, './sub-package-market/pages/aoi/components/select-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/aoi/components/select-drawer/index.wxml'] = $gwx3_XC_0( './sub-package-market/pages/aoi/components/select-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/aoi/components/select-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/aoi/components/select-drawer/index.js";define("sub-package-market/pages/aoi/components/select-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[7874],{"11Om":function(){Component({properties:{groupList:{type:Array,value:[]},visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(o){this.setData({show:o})}},methods:{onChooseGroup:function(o){this.triggerEvent("onGroupChange",o.currentTarget.dataset)},onClose:function(){this.setData({show:!1})}}})}},function(o){o(o.s="11Om")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/aoi/components/select-drawer/index.js'});require("sub-package-market/pages/aoi/components/select-drawer/index.js");$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-aoi'])
Z([3,'#FFFFFF'])
Z([3,'onBack'])
Z([1,true])
Z(z[3])
Z([3,'aoi'])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'container'])
Z([[2,'!'],[[7],[3,'isStaff']]])
Z([3,'place'])
Z([[7],[3,'noPosition']])
Z([[2,'||'],[[7],[3,'noPosition']],[[7],[3,'isDefaultGroup']]])
Z([[7],[3,'isDefaultGroup']])
Z(z[11])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isDefault']]],[[2,'!'],[[7],[3,'isStaff']]]])
Z([3,'group-container'])
Z([[2,'>'],[[6],[[7],[3,'groupList']],[3,'length']],[1,1]])
Z(z[17])
Z(z[17])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isStaff']]],[[7],[3,'isDefault']]])
Z([[7],[3,'isShowLoginButton']])
Z([3,'onGroupChange'])
Z([[7],[3,'groupList']])
Z([[7],[3,'showSelectDrawer']])
Z(z[5])
Z([[7],[3,'isShowLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./sub-package-market/pages/aoi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var fE=_n('view')
_rz(z,fE,'class',0,e,s,gg)
var oH=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var cI=_n('loading')
_(cF,cI)
}
else if(_oz(z,7,e,s,gg)){cF.wxVkey=2
}
else{cF.wxVkey=3
var oJ=_n('scroll-view')
_rz(z,oJ,'class',8,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',10,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,11,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,12,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(tM,oP)
if(_oz(z,13,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(tM,xQ)
if(_oz(z,14,e,s,gg)){xQ.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(lK,tM)
}
var aL=_v()
_(oJ,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',16,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,17,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,18,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,19,e,s,gg)){hU.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(aL,oR)
}
else if(_oz(z,20,e,s,gg)){aL.wxVkey=2
}
else{aL.wxVkey=3
}
lK.wxXCkey=1
aL.wxXCkey=1
_(cF,oJ)
}
var hG=_v()
_(fE,hG)
if(_oz(z,21,e,s,gg)){hG.wxVkey=1
}
var oV=_mz(z,'select-drawer',['bind:onGroupChange',22,'groupList',1,'visible',2],[],e,s,gg)
_(fE,oV)
var cW=_mz(z,'half-screen-login',['loginSource',25,'showLogin',1],[],e,s,gg)
_(fE,cW)
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/aoi/index.wxml'] = [$gwx3_XC_1, './sub-package-market/pages/aoi/index.wxml'];else __wxAppCode__['sub-package-market/pages/aoi/index.wxml'] = $gwx3_XC_1( './sub-package-market/pages/aoi/index.wxml' );
	;__wxRoute = "sub-package-market/pages/aoi/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/aoi/index.js";define("sub-package-market/pages/aoi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5031],{yBJS:function(t,i,a){var o=a("3+UJ");Page({robotId:"",thirdPartyType:"",thirdPartyId:"",pushId:"",data:{showType:"people",latitude:"",longitude:"",groupList:[],backgroundImg:"",isDefaultGroup:!1,aoiName:"闲鱼官方闲置群",isDefault:!1,isLoading:!0,isError:!1,isStaff:!1,isShowLogin:!1,isShowLoginButton:!1,currentGroup:{},showSelectDrawer:!1,currentIndex:0,noPosition:!1},onLoad:function(t){var i=this,a=t.robotId,e=t.thirdPartyType,n=t.thirdPartyId,s=t.pushId;this.robotId=a||"",this.thirdPartyId=n||"",this.thirdPartyType=e||"",this.pushId=s||"",o.EA.$checkUserLogin()?this.setData({isShowLogin:!1,isShowLoginButton:!1}):(this.setData({isShowLoginButton:!0}),this.checkStorage()),wx.getSetting({success:function(t){t.authSetting["scope.userLocation"]?((0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuoma_poi_uv"),i.getLocation()):!1===t.authSetting["scope.userLocation"]?i.setData({noPosition:!0},(function(){i.getData()})):i.authorizeLocation()},fail:function(t){i.authorizeLocation()}})},authorizeLocation:function(){var t=this;wx.authorize({scope:"scope.userLocation",success:function(){t.getLocation(),(0,o.ki)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuom_frist_poi",{type:"agree_poi"})},fail:function(){(0,o.ki)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuom_frist_poi",{type:"noagree_poi"}),t.setData({latitude:"",longitude:""},(function(){t.getData()}))}})},getData:function(){var t=this;(0,o.Up)({api:"mtop.taobao.idle.wx.group.invitation",v:"2.0",data:{latitude:this.data.latitude,longitude:this.data.longitude,robotId:this.robotId,thirdPartyId:this.thirdPartyId,thirdPartyType:this.thirdPartyType,pushId:this.pushId}}).then((function(i){t.isEmptyObject(i.data)?t.setData({isLoading:!1,isError:!0}):t.setData({groupList:i.data.invitationInfos||[],backgroundImg:i.data.backgroundImg||"",aoiName:i.data.aoiName||"闲鱼官方闲置群",isDefaultGroup:i.data.isDefaultGroup||!1,isDefault:i.data.isDefault||!1,isStaff:i.data.isStaff||!1,isLoading:!1,currentGroup:i.data.invitationInfos[0],noPosition:!t.data.latitude},(function(){t.reportAoiRecord()}))})).catch((function(i){(0,o.CF)("网络错误，请稍后重试"),t.setData({isLoading:!1,isError:!0})}))},getLocation:function(){var t=this;(0,o.Yf)({type:"wgs84",success:function(i){t.setData({latitude:String(i.latitude),longitude:String(i.longitude)},(function(){t.getData()}))},fail:function(i){t.setData({latitude:"",longitude:""},(function(){t.getData()}))}})},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},longPress:function(){(0,o.ki)("/idleFishWechatMiniProgram.shequnhuoma.huoma_keepclick",{latitude:this.data.latitude,longitude:this.data.longitude,robotId:this.robotId,thirdPartyId:this.thirdPartyId,thirdPartyType:this.thirdPartyType})},isEmptyObject:function(t){return"{}"===JSON.stringify(t)},onShareAppMessage:function(){return{title:"邀您进群买卖同城闲置",path:"/sub-package-market/pages/aoi/index?pushId="+this.pushId+"&robotId="+this.robotId+"&thirdPartyType="+this.thirdPartyType+"&thirdPartyId="+this.thirdPartyId,imageUrl:"https://gw.alicdn.com/imgextra/i4/O1CN01hRKas41b4kLjXyRd6_!!6000000003412-0-tps-678-552.jpg"}},onOpenSettingTap:function(){var t=this;(0,o.ki)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuoma_doudi",{type:"nopoi_gopoi"}),wx.openSetting({success:function(i){i.authSetting["scope.userLocation"]&&((0,o.ki)("/idleFishWechatMiniProgram.shequnhuoma.nopoi_repoi_open_poi"),t.getLocation())}})},onMainButtonTap:function(){this.setData({isShowLogin:!0})},checkStorage:function(){var t=this;o.tO.get(o.UW).then((function(i){if(i)(a=Date.now())-i>=864e5&&(o.tO.set(o.UW,a),t.setData({isShowLogin:!0}));else{var a=Date.now();o.tO.set(o.UW,a),t.setData({isShowLogin:!0})}}))},onAoiDrawerAppear:function(){(0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.NOpoi_rePOI")},onSelectTap:function(){this.setData({showSelectDrawer:!0})},onGroupChange:function(t){this.setData({showSelectDrawer:!1,currentGroup:this.data.groupList[t.detail.index],currentIndex:t.detail.index})},onTapLeft:function(){var t=(this.data.currentIndex-1+this.data.groupList.length)%this.data.groupList.length;this.setData({currentIndex:t,currentGroup:this.data.groupList[t]})},onTapRight:function(){var t=(this.data.currentIndex+1)%this.data.groupList.length;this.setData({currentIndex:t,currentGroup:this.data.groupList[t]})},reportAoiRecord:function(){this.data.isStaff?(0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.gerenhuoma_pageview"):(0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.qunhuom_pageview"),this.data.noPosition?(0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuoma_doudi",{type:"nopoi"}):this.data.isDefaultGroup&&(0,o.Ko)("/idleFishWechatMiniProgram.shequnhuoma.shequnhuoma_doudi",{type:"noqun",city:this.data.aoiName})}})}},function(t){t.O(0,[9986,2993],(function(){return"yBJS",t(t.s="yBJS")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/aoi/index.js'});require("sub-package-market/pages/aoi/index.js");$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'pageLoading']],[[2,'!'],[[7],[3,'pageError']]]])
Z([[2,'&&'],[[7],[3,'pageError']],[[2,'!'],[[7],[3,'pageNeedLogin']]]])
Z([3,'pageRetry'])
Z([[2,'||'],[[7],[3,'pageErrorButtonText']],[1,'刷新']])
Z([[7],[3,'pageErrorDesc']])
Z([[7],[3,'pageErrorShowButton']])
Z([[7],[3,'pageErrorTitle']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'!'],[[7],[3,'pageError']]]])
Z([3,'user-info'])
Z([3,'闲鱼'])
Z([3,'page-assistant-detail-user-info'])
Z([3,'user-avatar'])
Z([1,64])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'detailInfo']],[3,'sellerAvatar']])
Z(z[12])
Z([3,'user-tag'])
Z([1,32])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01FZyCtK1yZeFGuNrm2_!!6000000006593-2-tps-165-48.png'])
Z([1,110])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'!'],[[7],[3,'pageError']]]])
Z([3,'assistant-detail'])
Z([3,'main-picture-wrap'])
Z([3,'handleSwiperChange'])
Z(z[23])
Z([3,'swiper'])
Z([[6],[[7],[3,'detailInfo']],[3,'videoUrl']])
Z([[6],[[7],[3,'detailInfo']],[3,'mainPicList']])
Z([3,'index'])
Z([3,'filter:blur(30px);transform:scale(1.3);'])
Z([1,1000])
Z(z[13])
Z([[7],[3,'item']])
Z([3,'position:absolute;z-index:-1;'])
Z([1,750])
Z(z[32])
Z(z[30])
Z([3,'aspectFit'])
Z(z[32])
Z([3,'position:relative;z-index:5;'])
Z(z[34])
Z([[2,'||'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'detailInfo']],[3,'mainPicList']],[3,'length']],[1,0]],[[6],[[7],[3,'detailInfo']],[3,'videoUrl']]],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'detailInfo']],[3,'mainPicList']],[3,'length']],[1,1]],[[2,'!'],[[6],[[7],[3,'detailInfo']],[3,'videoUrl']]]]])
Z([3,'detail-info-wrap'])
Z([[6],[[7],[3,'detailInfo']],[3,'qualityImg']])
Z([3,'quality'])
Z([1,40])
Z(z[37])
Z(z[43])
Z([3,'height:40rpx;position:absolute;top:20rpx;right: 0;'])
Z(z[17])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01W6yx9z1htTvjiT32O_!!6000000004335-2-tps-48-48.png'])
Z(z[17])
Z([3,'handleChatAssistant'])
Z([3,'assistant-wrap'])
Z([3,'assistant-avatar'])
Z([1,104])
Z(z[37])
Z([[2,'||'],[[6],[[7],[3,'detailInfo']],[3,'helperAvatar']],[1,'https://gw.alicdn.com/imgextra/i4/O1CN01TuM4Dm1UeHnVCay6d_!!6000000002542-2-tps-200-200.png']])
Z(z[55])
Z([[7],[3,'questionRenderList']])
Z(z[28])
Z([3,'item'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'question']],[[6],[[7],[3,'item']],[3,'answer']]])
Z([3,'handleQuestionClick'])
Z([3,'list-item'])
Z(z[32])
Z([[2,'?:'],[[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'questionRenderList']],[3,'length']],[1,1]]],[1,'box-shadow: inset 0rpx -1rpx 0px 0px rgba(235, 235, 235, 0.5);'],[1,'']])
Z([1,16])
Z(z[37])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01EN6vHB1j73HskjaZd_!!6000000004500-2-tps-36-24.png'])
Z([a,[3,'transform:rotate('],[[2,'?:'],[[6],[[7],[3,'item']],[3,'showAnswer']],[1,'180deg'],[1,'0']],[3,');opacity: 0.6;']])
Z([1,24])
Z([[6],[[7],[3,'item']],[3,'showAnswer']])
Z([[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'isLogin']]],[[7],[3,'isUserIdMatch']]],[[6],[[7],[3,'detailStatusMap']],[[7],[3,'detailStatus']]]])
Z([3,'detail-operate-wrap'])
Z([3,'xianyu-background'])
Z([1,160])
Z(z[37])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01AWHwP51CSgfZxxnB4_!!6000000000080-2-tps-1117-148.png'])
Z(z[34])
Z([[2,'&&'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'detailStatus']],[1,'0']],[[2,'==='],[[7],[3,'detailStatus']],[1,'-20']]],[[2,'==='],[[7],[3,'detailStatus']],[1,'-30']]],[[7],[3,'showBindBangBangProtocol']]])
Z([a,[3,'protocol-wrap '],[[2,'?:'],[[7],[3,'shakingAni']],[1,'protocol-shake'],[1,'']]])
Z([[7],[3,'isBindBangBangProtocol']])
Z([3,'handleSignProtocol'])
Z(z[17])
Z(z[37])
Z([1,'https://gw.alicdn.com/imgextra/i2/O1CN01GXTlNK1nYliN7t9UB_!!6000000005102-2-tps-48-48.png'])
Z(z[17])
Z(z[83])
Z(z[17])
Z(z[37])
Z([1,'https://gw.alicdn.com/imgextra/i3/O1CN01KSzIiP1DlkmLQDn1A_!!6000000000257-2-tps-48-48.png'])
Z(z[17])
Z([[2,'||'],[[2,'!'],[[7],[3,'isLogin']]],[[7],[3,'isUserIdMatch']]])
Z([[7],[3,'isCancelOrderDrawerShow']])
Z([3,'10000'])
Z([3,'cancel-drawer-wrap'])
Z([3,'closeCancelDrawerWrap'])
Z([3,'close-icon'])
Z([1,48])
Z(z[37])
Z([1,'https://gw.alicdn.com/imgextra/i1/O1CN01KTRTDr1QC6xwlFCEs_!!6000000001939-2-tps-72-72.png'])
Z(z[99])
Z([[7],[3,'isIphoneX']])
Z([1,true])
Z([3,'xianyubangbang'])
Z([[7],[3,'showHalfScreenLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./sub-package-market/pages/assistant-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var b3=_n('page-loading')
_(lY,b3)
}
var aZ=_v()
_(r,aZ)
if(_oz(z,1,e,s,gg)){aZ.wxVkey=1
var o4=_mz(z,'page-error',['bind:action',2,'buttonText',1,'desc',2,'showButton',3,'title',4],[],e,s,gg)
_(aZ,o4)
}
var t1=_v()
_(r,t1)
if(_oz(z,7,e,s,gg)){t1.wxVkey=1
var x5=_mz(z,'navbar',['slotName',8,'title',1],[],e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',10,e,s,gg)
var f7=_mz(z,'fish-image',['class',11,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(o6,f7)
var c8=_mz(z,'fish-image',['class',16,'height',1,'src',2,'width',3],[],e,s,gg)
_(o6,c8)
_(x5,o6)
_(t1,x5)
}
var e2=_v()
_(r,e2)
if(_oz(z,20,e,s,gg)){e2.wxVkey=1
var h9=_mz(z,'scroll-view',['scrollY',-1,'class',21],[],e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',22,e,s,gg)
var aDB=_mz(z,'swiper',['bind:change',23,'bindchange',1,'class',2],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,26,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_n('swiper-item')
var hMB=_mz(z,'fish-image',['customStyle',29,'height',1,'mode',2,'src',3,'style',4,'width',5],[],xIB,oHB,gg)
_(cLB,hMB)
var oNB=_mz(z,'fish-image',['data-url',35,'height',1,'mode',2,'src',3,'style',4,'width',5],[],xIB,oHB,gg)
_(cLB,oNB)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=4
_2z(z,27,bGB,e,s,gg,eFB,'item','index','index')
tEB.wxXCkey=1
_(oBB,aDB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,41,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
_(h9,oBB)
var cOB=_n('view')
_rz(z,cOB,'class',42,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,43,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'fish-image',['class',44,'height',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(oPB,lQB)
}
var aRB=_mz(z,'fish-image',['height',49,'src',1,'width',2],[],e,s,gg)
_(cOB,aRB)
oPB.wxXCkey=1
oPB.wxXCkey=3
_(h9,cOB)
var tSB=_mz(z,'view',['bind:tap',52,'class',1],[],e,s,gg)
var eTB=_mz(z,'fish-image',['class',54,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(tSB,eTB)
_(h9,tSB)
var bUB=_v()
_(h9,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
if(_oz(z,62,oXB,xWB,gg)){h1B.wxVkey=1
var o2B=_mz(z,'view',['bind:tap',63,'class',1,'data-item',2,'style',3],[],oXB,xWB,gg)
var o4B=_mz(z,'fish-image',['height',67,'mode',1,'src',2,'style',3,'width',4],[],oXB,xWB,gg)
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,72,oXB,xWB,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
_(h1B,o2B)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
return fYB
}
bUB.wxXCkey=4
_2z(z,59,oVB,e,s,gg,bUB,'item','index','index')
var o0=_v()
_(h9,o0)
if(_oz(z,73,e,s,gg)){o0.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',74,e,s,gg)
var t7B=_mz(z,'fish-image',['class',75,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(l5B,t7B)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,80,e,s,gg)){a6B.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',81,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,82,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'fish-image',['bind:tap',83,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(b9B,o0B)
}
else{b9B.wxVkey=2
var xAC=_mz(z,'fish-image',['bind:tap',88,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(b9B,xAC)
}
b9B.wxXCkey=1
b9B.wxXCkey=3
b9B.wxXCkey=3
_(a6B,e8B)
}
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o0,l5B)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,93,e,s,gg)){cAB.wxVkey=1
}
var oBC=_mz(z,'drawer',['visible',94,'zindex',1],[],e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',96,e,s,gg)
var hEC=_mz(z,'fish-image',['bind:tap',97,'class',1,'height',2,'mode',3,'src',4,'width',5],[],e,s,gg)
_(fCC,hEC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,103,e,s,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
_(oBC,fCC)
_(h9,oBC)
var oFC=_mz(z,'half-screen-login',['isNeedRefresh',104,'loginSource',1,'showLogin',2],[],e,s,gg)
_(h9,oFC)
o0.wxXCkey=1
o0.wxXCkey=3
cAB.wxXCkey=1
_(e2,h9)
}
lY.wxXCkey=1
lY.wxXCkey=3
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
e2.wxXCkey=1
e2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/assistant-detail/index.wxml'] = [$gwx3_XC_2, './sub-package-market/pages/assistant-detail/index.wxml'];else __wxAppCode__['sub-package-market/pages/assistant-detail/index.wxml'] = $gwx3_XC_2( './sub-package-market/pages/assistant-detail/index.wxml' );
	;__wxRoute = "sub-package-market/pages/assistant-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/assistant-detail/index.js";define("sub-package-market/pages/assistant-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2447],{GVff:function(i,t,e){var a,n,o=e("BDsD"),s=e("JF9m"),d=e("3+UJ"),r="0",l="-20",h="-30",u=((a={})[r]={mainTitle:"宝贝信息确认中",subTitle:"确认无误后内容会自动同步到你的发布",buttons:[{backgroundColor:"#1f1f1f",textColor:"#ffe60f",text:"确认无误",action:"handleConfirmInfo"}]},a[l]={mainTitle:"宝贝信息确认中",subTitle:"确认无误后内容会自动同步到你的发布",buttons:[{backgroundColor:"#1f1f1f",textColor:"#ffe60f",text:"确认无误",action:"handleConfirmEditInfo"}]},a[h]={mainTitle:"宝贝信息确认中",subTitle:"确认无误后内容会自动同步到你的发布",buttons:[{backgroundColor:"#1f1f1f",textColor:"#ffe60f",text:"确认无误",action:"handleRePublish"}]},a[1]={mainTitle:"宝贝被帮卖中",subTitle:"助理正在帮你努力售卖中",buttons:[{backgroundColor:"#f7f7f7",textColor:"#1f1f1f",text:"取消帮卖",action:"handleCancelAssistant"}]},a[-1]={mainTitle:"帮卖服务已取消",subTitle:"有闲置还可以选择帮帮哦",buttons:[{backgroundColor:"#1f1f1f",textColor:"#ffe60f",text:"重新帮卖",action:"handleReStartService"}]},a);!function(i){i.Publish="publish",i.Edit="edit"}(n||(n={})),(0,d.Zb)("Assistant-detail").printInfo,Page({data:{detailStatusMap:u,currentSwiperIndex:1,detailStatus:r,navbarHeight:88,detailInfo:{},allDescriptionArr:[],isBindBangBangProtocol:!1,showBindBangBangProtocol:!1,serviceBindStatus:!1,protocolInfos:[{title:"《闲鱼帮帮用户服务协议》",url:"https://terms.goofish.com/legal-agreement/terms/b_end_product_protocol/20240924205740556/20240924205740556.html"}],questionRenderList:[],uniqueCode:0,AGoodsMainPicList:[],pageError:!1,pageLoading:!0,refreshWhenShow:!1,shakingAni:!1,isLogin:!1,isUserIdMatch:!1,isCancelOrderDrawerShow:!1,isIphoneX:d.OB.isIphoneX,pageErrorTitle:"",pageErrorDesc:"",pageErrorButtonText:"",pageErrorShowButton:!0,showHalfScreenLogin:!1},pageInfoType:0,draftId:"",itemId:"",userId:"",finishPublish:!1,cancelOrderLock:!1,reStartOrderLock:!1,inEdit:!1,isFinishEdit:!1,inRePublish:!1,isFinishRePublish:!1,onLoad:function(i){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var t=null!=i?i:{},e=t.draftId,a=void 0===e?"":e,n=t.itemId,o=void 0===n?"":n,s=t.isEdit,r=void 0===s?"":s,l=t.isRePublish,h=void 0===l?"":l;this.draftId=a,this.itemId=o,this.inEdit=(0,d.oA)(r),this.inRePublish=(0,d.oA)(h),this.doInit(),this.doFetchData()},onShow:function(){this.data.refreshWhenShow&&(this.pageRetry(),this.setData({refreshWhenShow:!1}))},doInit:function(){var i=d.OB.systemInfo,t=i.statusBarHeight+("android"===i.platform?48:44),e=Date.now(),a=d.EA.$checkUserLogin();this.setData({navbarHeight:t,uniqueCode:e,isLogin:a}),a&&(this.userId=d.EA.$getUserId()||"")},doFetchData:function(){this.itemId?(this.pageInfoType=1,this.fetchItemDetailInfo(this.itemId,1)):this.draftId?(this.pageInfoType=0,this.fetchItemDetailInfo(this.draftId,0)):this.setData({pageError:!0})},fetchItemDetailInfo:function(i,t){var e=this;(0,d.Up)({api:"mtop.taobao.idle.assisted.item.detail",showErrorToast:!1,needLogin:!1,data:{itemId:i,type:t}}).then((function(i){i.data?e.handleDetailInfo(i.data):e.setData({pageError:!0,pageLoading:!1,pageErrorTitle:"页面加载失败，请刷新重试",pageErrorDesc:"这里信息量太大，给我点时间准备下嘛～",pageErrorShowButton:!0})}),(function(i){var t,a=((null===(t=null==i?void 0:i.ret)||void 0===t?void 0:t[0])||"").split("::"),n=a[0],o=void 0===n?"":n,s=a[1],d=void 0===s?"":s;e.setData({pageError:!0,pageLoading:!1,pageErrorTitle:d,pageErrorShowButton:"FAIL_BIZ_ITEM_DELETE_ERROR"!==o})})).catch((function(){e.setData({pageError:!0,pageLoading:!1,pageErrorTitle:"页面加载失败，请刷新重试",pageErrorDesc:"这里信息量太大，给我点时间准备下嘛～",pageErrorShowButton:!0})}))},getDetailStatusByQueryParams:function(i,t){return this.inEdit&&""+i=="1"&&!this.isFinishEdit?l:this.inRePublish&&""+i=="1"&&t&&!this.isFinishRePublish?h:""+i},handleDetailInfo:function(i){var t=i.questionInfoList,e=void 0===t?[]:t,a=i.status,n=i.alipayBinding,s=i.isOwner,r=i.itemStatus,l=e.map((function(i,t){return{key:t,showAnswer:!1,question:i.question,answer:i.answer}}));this.itemId=this.itemId||""+((null==i?void 0:i.itemId)||"");var h=(null==i?void 0:i.title)?i.title.split("\n"):[],u=(null==i?void 0:i.desc)?i.desc.split("\n"):[];this.setData({detailInfo:i,pageLoading:!1,questionRenderList:l,detailStatus:this.getDetailStatusByQueryParams(a,r),isBindBangBangProtocol:(0,d.oA)(n),showBindBangBangProtocol:!(0,d.oA)(n),serviceBindStatus:(0,d.oA)(n),isUserIdMatch:!!s,allDescriptionArr:(0,o.ev)((0,o.ev)([],h,!0),u,!0).filter((function(i){return i}))}),-1===a&&(0,d.IM)("A_sku_detali_donecancel","EXP")},handleSwiperChange:function(i){this.setData({currentSwiperIndex:i.detail.current+1})},handleButtonClick:function(i){var t,e;if(this.data.isLogin){var a=(null===(e=null===(t=null==i?void 0:i.currentTarget)||void 0===t?void 0:t.dataset)||void 0===e?void 0:e.action)||"";if(!a)return;this[a]&&this[a]()}else this.setData({showHalfScreenLogin:!0})},cancelAssistant:function(){var i=this;this.cancelOrderLock||(this.cancelOrderLock=!0,(0,d.IM)("A_sku_detali_cancelhelp","CLK"),(0,d.Up)({api:"mtop.taobao.idle.assisted.cancel.order",v:"1.0",data:{itemId:this.itemId}}).then((function(){i.pageRetry()}),(function(t){var e,a=((null===(e=null==t?void 0:t.ret)||void 0===e?void 0:e[0])||"").split("::"),n=(a[0],a[1]),o=void 0===n?"":n;i.cancelOrderLock=!1,(0,d.CF)(o||"取消帮帮失败")})).catch((function(){i.cancelOrderLock=!1})))},handleGoToOrderDetail:function(){(0,d.WO)("https://h5.m.goofish.com/wow/moyu/moyu-project/wx-transaction/pages/soldList",{needLogin:!0})},handleQuestionClick:function(i){var t,e,a,n=(null===(a=null===(e=i.currentTarget)||void 0===e?void 0:e.dataset)||void 0===a?void 0:a.item)||{},o=n.key,s=n.showAnswer;this.setData(((t={})["questionRenderList["+o+"].showAnswer"]=!s,t))},handleConfirmInfo:function(i){var t,e=this;if([r,l,h].includes(this.data.detailStatus))if(this.data.detailStatus===r&&(0,d.IM)("A_sku_detail_makesure","CLK",{first_create:!0,item_id:this.itemId||""}),this.data.detailStatus===l&&(0,d.IM)("A_sku_detail_makesure","CLK",{revise_again:!0,item_id:this.itemId||""}),d.EA.$checkUserLogin()){if(!this.data.isBindBangBangProtocol)return wx.showToast({title:"请查看并签署帮帮协议",mask:!1,duration:1500,icon:"none"}),void this.setData({shakingAni:!0},(function(){setTimeout((function(){e.setData({shakingAni:!1})}),200)}));var a=(null===(t=this.data.detailInfo)||void 0===t?void 0:t.mainPicList)||[],o=getApp(),u=[];this.finishPublish||(o.login.getSession((function(i){for(var t in i)i[t]&&u.push(t+"="+i[t])})),Promise.all(a.map(d.Ju)).then((function(t){(0,s.I)({onGetWxFilePathList:function(){return Promise.resolve(t)},data:{"content-type":"multipart/form-data",bizCode:"fleamarket",name:"fileFromAlbum"},header:{cookie:u.join("; "),"content-type":"multipart/form-data"}}).then((function(t){e.setData({AGoodsMainPicList:t.resList.map((function(i,t){var e=i.pix.split("x");return{major:0===t,type:0,url:i.url,widthSize:e[0]||"",heightSize:e[1]||""}}))},(function(){i===n.Edit?e.editGoods():e.publishGoods()}))})).catch((function(i){-9999!==i.errorCode&&(0,d.CF)("确认失败，请稍后再试")}))})).catch((function(){e.triggerEvent("shareImgOk",{imgTempUrl:""})})))}else d.EA.$goLogin()},generatePublishParams:function(i){var t,e,a,n,s,r,l,h,u,c,f,p,v,g,m,I,b,D,L,O,P,w,S,C=(null===(a=null===(e=null===(t=this.data.detailInfo)||void 0===t?void 0:t.publishDO)||void 0===e?void 0:e.imageInfoDOList)||void 0===a?void 0:a.find((function(i){return i.videoUrl})))||null;return C&&this.setData({AGoodsMainPicList:(0,o.ev)([C],this.data.AGoodsMainPicList,!0)}),{skipScene:i,itemPriceDTO:{priceInCent:(0,d.T3)(this.data.detailInfo.originalPrice),originPriceInCent:(0,d.T3)(null===(s=null===(n=this.data.detailInfo)||void 0===n?void 0:n.publishDO)||void 0===s?void 0:s.originalPrice)},uniqueCode:this.data.uniqueCode,itemAddrDTO:(null===(l=null===(r=this.data.detailInfo)||void 0===r?void 0:r.publishDO)||void 0===l?void 0:l.itemAddrDTO)?JSON.parse(null===(u=null===(h=this.data.detailInfo)||void 0===h?void 0:h.publishDO)||void 0===u?void 0:u.itemAddrDTO):{},itemCatDTO:(null===(f=null===(c=this.data.detailInfo)||void 0===c?void 0:c.publishDO)||void 0===f?void 0:f.itemCatDTO)?JSON.parse(this.data.detailInfo.publishDO.itemCatDTO):{},itemLabelExtList:null===(v=null===(p=this.data.detailInfo)||void 0===p?void 0:p.publishDO)||void 0===v?void 0:v.itemLabelExtList,itemTypeStr:null===(m=null===(g=this.data.detailInfo)||void 0===g?void 0:g.publishDO)||void 0===m?void 0:m.type,itemTextDTO:{title:(0,d.cj)(this.data.detailInfo.title),desc:(0,d.cj)((null===(b=null===(I=this.data.detailInfo)||void 0===I?void 0:I.publishDO)||void 0===b?void 0:b.desc)||"")},simpleItem:!0,defaultPrice:!this.data.detailInfo.price,itemPostFeeDTO:(null===(L=null===(D=this.data.detailInfo)||void 0===D?void 0:D.publishDO)||void 0===L?void 0:L.itemPostFeeDTO)?JSON.parse(this.data.detailInfo.publishDO.itemPostFeeDTO):{},imageInfoDOList:null===(P=null===(O=this.data.detailInfo)||void 0===O?void 0:O.publishDO)||void 0===P?void 0:P.imageInfoDOList,saveSource:"bangbangmai",yhbItemInfoDTO:(null===(S=null===(w=this.data.detailInfo)||void 0===w?void 0:w.publishDO)||void 0===S?void 0:S.yhbItemInfoDTO)?JSON.parse(this.data.detailInfo.publishDO.yhbItemInfoDTO):void 0}},publishGoods:function(i){var t=this;if(!this.finishPublish){this.finishPublish=!0,wx.showLoading({title:"发布中",mask:!0});var e=this.generatePublishParams(i);(0,d.Up)({api:"mtop.idle.wx.idleitem.publish",v:"1.0",data:(0,o.pi)((0,o.pi)({},e),{sourceId:"wechatMiniBangBangPublish",needIdempotentPublish:!0,idempotentPublishBizCode:"bangbangmai",idempotentPublishKey:this.draftId&&this.userId?this.draftId+this.userId:""})}).then((function(i){if(i.data){var e=i.data.itemId;t.syncConfirmInfo(e,t.draftId)}else wx.hideLoading(),(0,d.CF)("发布商品失败"),t.finishPublish=!1}),(function(i){var e,a=((null===(e=null==i?void 0:i.ret)||void 0===e?void 0:e[0])||"").split("::"),n=(a[0],a[1]),o=void 0===n?"":n;wx.hideLoading(),(0,d.CF)(o||"发布商品失败"),t.finishPublish=!1})).catch((function(){t.finishPublish=!1,wx.hideLoading()}))}},editGoods:function(){var i=this;if(!this.finishPublish){this.finishPublish=!0,wx.showLoading({title:"发布中",mask:!0});var t=this.generatePublishParams("");(0,d.Up)({api:"mtop.idle.wx.idleitem.edit",v:"1.0",data:(0,o.pi)((0,o.pi)({},t),{itemId:this.itemId,sourceId:"wechatMiniBangBangEdit",itemToBuyDTO:null,itemStatus:null})}).then((function(t){i.isFinishEdit=!0,i.pageRetry()}),(function(t){var e,a=((null===(e=null==t?void 0:t.ret)||void 0===e?void 0:e[0])||"").split("::"),n=(a[0],a[1]),o=void 0===n?"":n;(0,d.CF)(o||"确认失败，请稍后再试"),i.finishPublish=!1})).catch((function(t){i.finishPublish=!1})).finally((function(){wx.hideLoading()}))}},rePublishGoods:function(){var i=this;(0,d.IM)("A_sku_detail_makesure","CLK",{re_publish:!0,item_id:this.itemId||""}),wx.showLoading({title:"上架中",mask:!0}),(0,d.Up)({api:"mtop.taobao.idle.assisted.item.reshelf",v:"1.0",data:{itemId:this.itemId}}).then((function(t){i.isFinishRePublish=!0,i.pageRetry()}),(function(i){var t,e=((null===(t=null==i?void 0:i.ret)||void 0===t?void 0:t[0])||"").split("::"),a=(e[0],e[1]),n=void 0===a?"":a;(0,d.CF)(n||"确认失败，请稍后再试")})).catch((function(i){})).finally((function(){wx.hideLoading()}))},syncConfirmInfo:function(i,t){var e,a,n,o=this;(0,d.Up)({api:"mtop.taobao.idle.assisted.confirm.publish",v:"1.0",data:{draftId:t,itemId:i,picUrl:(null===(a=null===(e=this.data.detailInfo)||void 0===e?void 0:e.mainPicList)||void 0===a?void 0:a[0])||"",price:null===(n=this.data.detailInfo)||void 0===n?void 0:n.price,hasSignedAgreement:this.data.serviceBindStatus,title:this.data.detailInfo.title}}).finally((function(){wx.hideLoading(),o.pageRetry()}))},pageRetry:function(){var i=this;this.setData({pageError:!1,pageLoading:!0,isCancelOrderDrawerShow:!1},(function(){i.reStartOrderLock=!1,i.cancelOrderLock=!1,1===i.pageInfoType&&i.itemId?i.fetchItemDetailInfo(i.itemId,1):0===i.pageInfoType&&i.draftId?i.fetchItemDetailInfo(i.draftId,0):i.setData({pageError:!0,pageLoading:!1})}))},handleSignProtocol:function(){this.setData({isBindBangBangProtocol:!this.data.isBindBangBangProtocol})},handleClickProtocol:function(i){var t=i.currentTarget.dataset.url||"";t&&(0,d.WO)(t)},handleChatAssistant:function(){(0,d.WO)("/sub-package-market/pages/assistant-qrcode/index?type=add",{needLogin:!0})},handleConfirmEditInfo:function(){this.handleConfirmInfo(n.Edit)},handleRePublish:function(){this.rePublishGoods()},handleReStartService:function(){this.reStartService()},reStartService:function(){var i,t=this;this.reStartOrderLock||(this.reStartOrderLock=!0,(0,d.Up)({api:"mtop.taobao.idle.assisted.reassist",v:"1.0",data:{orderId:null===(i=this.data.detailInfo)||void 0===i?void 0:i.orderId}}).then((function(){t.pageRetry()}),(function(i){var e,a=((null===(e=null==i?void 0:i.ret)||void 0===e?void 0:e[0])||"").split("::"),n=(a[0],a[1]),o=void 0===n?"":n;t.reStartOrderLock=!1,(0,d.CF)(o||"重新帮卖失败，请稍后再试")})).catch((function(){t.reStartOrderLock=!1})))},closeCancelDrawerWrap:function(){this.setData({isCancelOrderDrawerShow:!1})},handleCancelAssistant:function(){this.setData({isCancelOrderDrawerShow:!0})},goLogin:function(){d.EA.$goLogin()}})}},function(i){i.O(0,[9986,2993],(function(){return"GVff",i(i.s="GVff")})),i.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/assistant-detail/index.js'});require("sub-package-market/pages/assistant-detail/index.js");$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comp-barrage-container'])
Z([[7],[3,'barrageStyle']])
Z([3,'barrage-list'])
Z([3,'barrage'])
Z([a,[3,'opacity:'],[[2,'?:'],[[2,'==='],[[7],[3,'showBarrageIndex']],[1,'1']],[1,'1'],[1,'0']],[3,';left:'],[[7],[3,'barrage1Left']],[3,';transition:left linear;transition-duration: '],[[2,'?:'],[[2,'==='],[[7],[3,'barrage1MoveType']],[1,'move']],[[7],[3,'loopTime']],[1,'0']],[3,'s;']])
Z([[7],[3,'barrageItems']])
Z([3,'index'])
Z([3,'barrage-item'])
Z(z[6])
Z([1,40])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z(z[9])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[9])
Z(z[10])
Z(z[9])
Z(z[2])
Z([a,z[4][1],[[2,'?:'],[[2,'==='],[[7],[3,'showBarrageIndex']],[1,'1']],[1,'0'],[1,'1']],z[4][3],[[7],[3,'barrage2Left']],z[4][5],[[2,'?:'],[[2,'==='],[[7],[3,'barrage2MoveType']],[1,'move']],[[7],[3,'loopTime']],[1,'0']],z[4][7]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[9])
Z(z[10])
Z(z[9])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[9])
Z(z[10])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./sub-package-market/pages/assistant-qrcode/barrage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var oHC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lIC=_mz(z,'view',['class',2,'id',1,'style',2],[],e,s,gg)
var aJC=_v()
_(lIC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_n('view')
_rz(z,oPC,'class',7,bMC,eLC,gg)
var fQC=_mz(z,'fish-image',['height',9,'src',1,'width',2],[],bMC,eLC,gg)
_(oPC,fQC)
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=4
_2z(z,5,tKC,e,s,gg,aJC,'item','index','index')
var cRC=_v()
_(lIC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_n('view')
_rz(z,aXC,'class',14,cUC,oTC,gg)
var tYC=_mz(z,'fish-image',['height',16,'src',1,'width',2],[],cUC,oTC,gg)
_(aXC,tYC)
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,12,hSC,e,s,gg,cRC,'item','index','index')
_(oHC,lIC)
var eZC=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_n('view')
_rz(z,h7C,'class',23,o4C,x3C,gg)
var o8C=_mz(z,'fish-image',['height',25,'src',1,'width',2],[],o4C,x3C,gg)
_(h7C,o8C)
_(f5C,h7C)
return f5C
}
b1C.wxXCkey=4
_2z(z,21,o2C,e,s,gg,b1C,'item','index','index')
var c9C=_v()
_(eZC,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_n('view')
_rz(z,bED,'class',30,aBD,lAD,gg)
var oFD=_mz(z,'fish-image',['height',32,'src',1,'width',2],[],aBD,lAD,gg)
_(bED,oFD)
_(tCD,bED)
return tCD
}
c9C.wxXCkey=4
_2z(z,28,o0C,e,s,gg,c9C,'item','index','index')
_(oHC,eZC)
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/assistant-qrcode/barrage/index.wxml'] = [$gwx3_XC_3, './sub-package-market/pages/assistant-qrcode/barrage/index.wxml'];else __wxAppCode__['sub-package-market/pages/assistant-qrcode/barrage/index.wxml'] = $gwx3_XC_3( './sub-package-market/pages/assistant-qrcode/barrage/index.wxml' );
	;__wxRoute = "sub-package-market/pages/assistant-qrcode/barrage/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/assistant-qrcode/barrage/index.js";define("sub-package-market/pages/assistant-qrcode/barrage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5212],{oJrT:function(){Component({properties:{barrageStyle:{type:String,default:""},barrageItems:{type:Array,default:[]}},data:{loopTime:0,showBarrageIndex:"1",barrage1Left:"0rpx",barrage2Left:"750rpx",barrage1MoveType:"move"},lifetimes:{attached:function(){var e=this;wx.createSelectorQuery().in(this).select("#barrage").boundingClientRect((function(a){if(a.width){var r=a.width/2,t=parseInt(""+r/50,10);t<1||(e.setData({barrage1Left:"-"+r+"px",barrage2Left:"0px",loopTime:t,barrage1MoveType:"move"}),setInterval((function(){"1"===e.data.showBarrageIndex?e.setData({barrage1Left:"0px",barrage1MoveType:"flash",barrage2Left:"-"+r+"px",barrage2MoveType:"move",showBarrageIndex:"2"}):e.setData({barrage2Left:"0px",barrage2MoveType:"flash",barrage1Left:"-"+r+"px",barrage1MoveType:"move",showBarrageIndex:"1"})}),1e3*t))}})).exec()}},methods:{}})}},function(e){e(e.s="oJrT")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/assistant-qrcode/barrage/index.js'});require("sub-package-market/pages/assistant-qrcode/barrage/index.js");$gwx3_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_4 || [];
function gz$gwx3_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isLoading']],[[2,'!'],[[7],[3,'isError']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'pageRetry'])
Z([3,'assistant-qrcode-page'])
Z([3,'#FFFFFF'])
Z([3,'onBack'])
Z([1,true])
Z(z[6])
Z([3,'aoi'])
Z([[7],[3,'barrageInfos']])
Z([3,'position:absolute;top:220rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_4=true;
var x=['./sub-package-market/pages/assistant-qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_4_1()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
var cJD=_n('page-loading')
_(oHD,cJD)
}
var fID=_v()
_(r,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
var hKD=_n('page-error')
_rz(z,hKD,'bind:action',2,e,s,gg)
_(fID,hKD)
}
var oLD=_n('view')
_rz(z,oLD,'class',3,e,s,gg)
var cMD=_mz(z,'navbar',['backgroundColor',4,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
_(oLD,cMD)
var oND=_mz(z,'barrage',['barrageItems',9,'barrageStyle',1],[],e,s,gg)
_(oLD,oND)
_(r,oLD)
oHD.wxXCkey=1
oHD.wxXCkey=3
fID.wxXCkey=1
fID.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/assistant-qrcode/index.wxml'] = [$gwx3_XC_4, './sub-package-market/pages/assistant-qrcode/index.wxml'];else __wxAppCode__['sub-package-market/pages/assistant-qrcode/index.wxml'] = $gwx3_XC_4( './sub-package-market/pages/assistant-qrcode/index.wxml' );
	;__wxRoute = "sub-package-market/pages/assistant-qrcode/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/assistant-qrcode/index.js";define("sub-package-market/pages/assistant-qrcode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4069],{Ao3T:function(t,a,i){var n=i("3+UJ");(0,n.Zb)("assistant-qrcode").printInfo,Page({unionId:"",data:{isLoading:!0,isError:!1,showDrawer:!1,qrCodeUrl:"",barrageInfos:(0,n.Sy)([{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01xJWYjb27hHOhm8v6A_!!6000000007828-2-tps-60-60.png",text:"今日已有99+位鱼友添加了帮帮助理"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01xJWYjb27hHOhm8v6A_!!6000000007828-2-tps-60-60.png",text:"累计已有999+位鱼友添加了帮帮助理"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***9刚刚成功添加帮帮助理"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"人间***小可爱刚刚成功添加帮帮助理"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"东方***果正在去添加帮帮助理的路上"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"栀子***花刚刚使用帮帮服务成功发布一件冲锋衣"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"随心***牛海已通过帮帮服务卖出15件闲置宝贝"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"贝**果正在和帮帮助理沟通中"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"小雪***东屯多的酒店券仅1天就由帮帮助理协助卖出"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***1刚刚通过帮帮服务卖出一罐面霜"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***3有一件宝贝已卖出待邮寄"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***9已通过帮帮服务回血1000+元"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"风口**通过帮帮服务发布的宝贝已有10+人想要"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"霹雳***雷的宝贝询单正在由帮帮助理协助回复中"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***8已通过帮帮服务卖出1件闲置宝贝"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"cak***cal已使用帮帮服务超过20次"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"ha***sw刚刚使用帮帮服务成功发布一个婴儿推车"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***2有一件宝贝已卖出待邮寄"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***1的中古耳环询单正在由帮帮助理协助回复中"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***9的钓鱼杆正在被9个人推广中"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"小宇***物的钓鱼杆正在被23个人推广中"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"tb***7有一件宝贝已卖出待邮寄"},{avatar:"https://gw.alicdn.com/imgextra/i1/O1CN01HUYVzS1TS5dBuOpa0_!!6000000002380-2-tps-60-60.png",text:"花***士有一件宝贝已卖出待邮寄"}]),hasAttached:!1},onLoad:function(){this.fetchData()},fetchData:function(){var t=this;n.EA.$getWxOpenIdInfo().then((function(a){t.unionId=a.unionId||"",t.getQrData(a.unionId)}),(function(){t.setData({isLoading:!1,isError:!0})})).catch((function(a){t.setData({isLoading:!1,isError:!0})}))},getQrData:function(t){var a=this;(0,n.Up)({api:"mtop.idle.idleadv.assistsell.qrcode.get",v:"1.0",data:{unionId:t}}).then((function(t){if(null==t?void 0:t.data){var i=t.data,n=i.staffQr,e=i.hasAttached;a.setData({isLoading:!1,qrCodeUrl:(null==n?void 0:n.qrCode)||"",hasAttached:!!e})}else a.setData({isLoading:!1,isError:!0})})).catch((function(t){a.setData({isLoading:!1,isError:!0})}))},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},longPress:function(){(0,n.IM)("A_longpress_livecode","CLK")},onShareAppMessage:function(){return{title:"快分享给身边有需要的人吧～",path:"/sub-package-market/pages/assistant-qrcode/index",imageUrl:"https://gw.alicdn.com/imgextra/i2/O1CN01C4vBks1K33RcMYP8v_!!6000000001107-0-tps-1500-1200.jpg"}},pageRetry:function(){var t=this;this.setData({isLoading:!0,isError:!1},(function(){t.fetchData()}))}})}},function(t){t.O(0,[9986,2993],(function(){return"Ao3T",t(t.s="Ao3T")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/assistant-qrcode/index.js'});require("sub-package-market/pages/assistant-qrcode/index.js");$gwx3_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_5 || [];
function gz$gwx3_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-buyer-publisher'])
Z([3,'#f7f7f7'])
Z([3,'onBack'])
Z([1,true])
Z(z[3])
Z([3,'buyer-publisher'])
Z([3,'navbar-content'])
Z([3,'40'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01cYyK7c1L1y7axzANx_!!6000000001240-2-tps-316-52.png'])
Z([3,'218'])
Z([3,'main-content-container'])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'main-content-bcg'])
Z([3,'176'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01qWvGYt1teA5Mtbs83_!!6000000005926-2-tps-1017-264.png'])
Z([3,'678'])
Z([3,'onPriceListAppear'])
Z([[2,'>'],[[6],[[7],[3,'priceList']],[3,'length']],[1,0]])
Z([3,'desc-recommend-icon'])
Z([3,'28'])
Z(z[15])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN016ZIcZL1h7OMItuIL2_!!6000000004230-2-tps-42-40.png'])
Z(z[21])
Z([3,'onMainButtonAppear'])
Z(z[5])
Z([[7],[3,'isShowLoginDrawer']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_5=true;
var x=['./sub-package-market/pages/buyer-publisher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_5_1()
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var tQD=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
var eRD=_mz(z,'fish-image',['class',6,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
var bSD=_n('view')
_rz(z,bSD,'class',11,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,12,e,s,gg)){oTD.wxVkey=1
}
var xUD=_mz(z,'fish-image',['class',13,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(bSD,xUD)
var oVD=_n('appear')
_rz(z,oVD,'bind:appear',18,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,19,e,s,gg)){fWD.wxVkey=1
var cXD=_mz(z,'fish-image',['class',20,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(fWD,cXD)
}
fWD.wxXCkey=1
fWD.wxXCkey=3
_(bSD,oVD)
oTD.wxXCkey=1
_(aPD,bSD)
var hYD=_n('appear')
_rz(z,hYD,'bind:appear',25,e,s,gg)
_(aPD,hYD)
var oZD=_mz(z,'half-screen-login',['loginSource',26,'showLogin',1],[],e,s,gg)
_(aPD,oZD)
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-publisher/index.wxml'] = [$gwx3_XC_5, './sub-package-market/pages/buyer-publisher/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-publisher/index.wxml'] = $gwx3_XC_5( './sub-package-market/pages/buyer-publisher/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-publisher/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-publisher/index.js";define("sub-package-market/pages/buyer-publisher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4309],{j1wW:function(t,e,i){var a=i("BDsD"),n=i("3+UJ"),s=i("m7Ni");Page({openId:"",unionId:"",contentId:"",msgId:"",chatId:"",postId:"",data:{activeIndex:-1,isLogin:!1,isShowLoginDrawer:!0,isError:!1,isLoading:!1,desc:"",cateName:"",priceList:[]},onLoad:function(t){var e=this,i=t.msgId,a=t.contentId,s=t.chatId,o=t.postId;this.msgId=i||"",this.contentId=a||"",this.chatId=s||"",this.postId=o||"",n.EA.$checkUserLogin()?this.setData({isLogin:!0,isShowLoginDrawer:!1}):this.setData({isLogin:!1,isShowLoginDrawer:!0}),i||a?this.getPageRenderData(t):n.EA.$getWxOpenIdInfo().then((function(t){e.openId=t.openId||"",e.unionId=t.unionId||"",e.setData({isLoading:!1,isError:!1})}))},getPageRenderData:function(t){var e=this;n.EA.$getWxOpenIdInfo().then((function(i){e.openId=i.openId||"",e.unionId=i.unionId||"",(0,n.Up)({api:"mtop.taobao.idle.wx.want.buy.publish.render",v:"1.0",data:(0,a.pi)((0,a.pi)({},t),{openId:i.openId,unionId:i.unionId})}).then((function(t){e.setData({desc:t.data.data.wantBuyDesc,cateName:t.data.data.cateName,priceList:e.generatePriceList(t.data.data.priceList,t.data.data.wantBuyDesc)})})).catch((function(t){e.setData({isLoading:!1,isError:!0})}))}))},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},checkLogin:function(){this.data.isLogin||this.setData({isShowLoginDrawer:!0})},handleSubmit:function(){(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.release_clk"),this.data.desc?this.publish():(0,n.CF)("需要有描述才能发布哦~")},publish:function(){var t=this;(0,n.Up)({api:"mtop.taobao.idle.wx.want.buy.publish",v:"1.0",data:{openId:this.openId,unionId:this.unionId,desc:this.data.desc,cateName:this.data.cateName,contentId:this.contentId,postId:this.postId,chatId:this.chatId}}).then((function(e){(0,n.WO)("/sub-package-market/pages/buyer-square/index?showPublishSuccess=true&chatId="+t.chatId,{redirect:!0})})).catch((function(t){(0,n.CF)("发布失败，请稍后重试")}))},onTextareaInput:function(t){this.setData({desc:t.detail.value})},generatePriceList:function(t,e){return t.map((function(t,i){return e.includes(t)?{text:t,isActive:!0}:{text:t,isActive:!1}}))},onPriceTextTap:function(t){var e;(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.Quotes_clk");var i=t.currentTarget.dataset.index;this.data.activeIndex!==i&&this.setData(((e={})["priceList["+this.data.activeIndex+"].isActive"]=!1,e["priceList["+i+"].isActive"]=!0,e.activeIndex=i,e.desc=this.data.desc+this.data.priceList[i].text,e))},onPriceListAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.Quotes_exp")},onMainButtonAppear:function(){(0,n.hD)(s.JV.wantBuyClick),(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.release_exp")}})}},function(t){t.O(0,[9986,2993],(function(){return"j1wW",t(t.s="j1wW")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/buyer-publisher/index.js'});require("sub-package-market/pages/buyer-publisher/index.js");$gwx3_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
function gz$gwx3_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_6=true;
var x=['./sub-package-market/pages/buyer-recommend-square/components/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/filter/index.wxml'] = [$gwx3_XC_6, './sub-package-market/pages/buyer-recommend-square/components/filter/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/filter/index.wxml'] = $gwx3_XC_6( './sub-package-market/pages/buyer-recommend-square/components/filter/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-recommend-square/components/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-recommend-square/components/filter/index.js";define("sub-package-market/pages/buyer-recommend-square/components/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2735],{NTTU:function(){Component({properties:{filterList:{type:Array,value:[]},activeFilterIndex:{type:Number,value:0},totalBarHeight:{type:Number,value:0},showNavBar:{type:Boolean,value:!1}},data:{className:[]},observers:{filterList:function(t){t&&this.setData({className:t.map((function(e,a){return 0===a?{activeBoxName:"text-box-active-first",activeTextName:"text-active-first",boxName:"text-box",textName:"text"}:a===t.length-1?{activeBoxName:"text-box-active-last",activeTextName:"text-active-last",boxName:"text-box",textName:"text"}:{activeBoxName:"text-box-active",activeTextName:"text-active",boxName:"text-box",textName:"text"}}))})}},methods:{onFilterItemTap:function(t){this.triggerEvent("filterChange",t.currentTarget.dataset)}}})}},function(t){t(t.s="NTTU")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-recommend-square/components/filter/index.js'});require("sub-package-market/pages/buyer-recommend-square/components/filter/index.js");$gwx3_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_7 || [];
function gz$gwx3_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemAppear'])
Z([3,'onItemTap'])
Z([3,'onUserTap'])
Z([3,'user-info'])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z(z[4])
Z([[7],[3,'tag']])
Z([[2,'!=='],[[6],[[7],[3,'itemDO']],[3,'strPrice']],[1,'价格私聊']])
Z([[2,'!'],[[7],[3,'isExpanded']]])
Z([[2,'==='],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'image'])
Z([[7],[3,'showImageList']])
Z([3,'imageUrl'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'imageList']],[3,'length']],[[6],[[7],[3,'showImageList']],[3,'length']]],[1,0]]])
Z([[7],[3,'groupName']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_7=true;
var x=['./sub-package-market/pages/buyer-recommend-square/components/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_7_1()
var l3D=_n('appear')
_rz(z,l3D,'bind:appear',0,e,s,gg)
var a4D=_n('view')
_rz(z,a4D,'bind:tap',1,e,s,gg)
var x9D=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var o0D=_v()
_(x9D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_v()
_(oDE,oFE)
if(_oz(z,7,hCE,cBE,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
return oDE
}
o0D.wxXCkey=2
_2z(z,5,fAE,e,s,gg,o0D,'tag','index','tag')
_(a4D,x9D)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,8,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,9,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(a4D,b7D)
if(_oz(z,10,e,s,gg)){b7D.wxVkey=1
}
else{b7D.wxVkey=2
var lGE=_v()
_(b7D,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_v()
_(bKE,xME)
if(_oz(z,15,eJE,tIE,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
return bKE
}
lGE.wxXCkey=2
_2z(z,13,aHE,e,s,gg,lGE,'image','index','imageUrl')
}
var o8D=_v()
_(a4D,o8D)
if(_oz(z,16,e,s,gg)){o8D.wxVkey=1
}
t5D.wxXCkey=1
e6D.wxXCkey=1
b7D.wxXCkey=1
o8D.wxXCkey=1
_(l3D,a4D)
_(r,l3D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/item/index.wxml'] = [$gwx3_XC_7, './sub-package-market/pages/buyer-recommend-square/components/item/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-recommend-square/components/item/index.wxml'] = $gwx3_XC_7( './sub-package-market/pages/buyer-recommend-square/components/item/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-recommend-square/components/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-recommend-square/components/item/index.js";define("sub-package-market/pages/buyer-recommend-square/components/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[1654],{"8iUl":function(e,t,i){var r=i("BDsD"),s=i("3+UJ");Component({properties:{item:{type:Object,value:{}},groupId:{type:String,value:""},activeFilter:{type:String,value:""}},data:{isExpanded:!0,imageList:[],showImageList:[],groupName:"",itemDO:{},tagList:[],userInfo:{},postText:"",type:""},observers:{item:function(e){if(e){var t=(0,s.As)(e.itemDO.imageInfos).map((function(t,i){return(0,r.pi)((0,r.pi)({},t),{imageUrl:e.itemDO.imageUrls[i]})}));this.setData({imageList:t,showImageList:t.slice(0,3),itemDO:e.itemDO,groupName:e.groupName,tagList:e.tagList,userInfo:e.userInfo,postText:this.generatePostText(e.itemDO.attributeMap),type:"all"===this.properties.activeFilter?"全部":"本群"})}}},lifetimes:{created:function(){this.hasAppear=!1},ready:function(){this.checkText()}},methods:{onPreviewImage:function(e){(0,s.ki)("/idleFishWechatMiniProgram.wanttoby.Productcard_clk",{itemId:this.data.itemDO.itemId,type:2});var t=(e.currentTarget||{}).dataset.index;wx.previewImage({current:this.data.imageList[t].imageUrl,urls:this.data.imageList.map((function(e){return e.imageUrl}))})},checkText:function(){var e=this;this.createSelectorQuery().select("#desc-text").boundingClientRect((function(t){t&&(t.height>88*s.OB.windowWidth/750?e.setData({isExpanded:!1}):e.setData({isExpanded:!0}))})).exec()},onItemTap:function(){var e;(0,s.ki)("/idleFishWechatMiniProgram.wanttoby.Productcard_clk",{itemId:this.data.itemDO.itemId,type:3});var t=(null===(e=this.properties.userInfo)||void 0===e?void 0:e.idleUserBaseDO)||{},i=t.fullAvatar,a=t.snsNick,o=this.properties.itemDO,n=o.strPrice,m={nickname:a,sellerAvatar:i,userId:o.userId,area:""};(0,s.BO)({itemId:this.properties.itemDO.itemId,optimizeUrl:this.properties.itemDO.imageUrls[0],item:(0,r.pi)((0,r.pi)((0,r.pi)({},this.properties.itemDO),m),{originPrice:(0,s.T4)(n)}),images:(0,s.As)(this.properties.itemDO.imageInfos)}),(0,s.WO)("/pages/item-detail/index?id="+this.data.itemDO.itemId+"&formScene=buyerRecommendSquare&groupId="+this.properties.groupId)},onUserTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.wanttoby.Productcard_clk",{itemId:this.data.itemDO.itemId,type:0}),(0,s.WO)("/pages/personal/index?userId="+this.data.userInfo.userId)},onMessageTap:function(){if((0,s.ki)("/idleFishWechatMiniProgram.wanttoby.Productcard_clk",{itemId:this.data.itemDO.itemId,type:1}),s.EA.$getUserId()===this.data.userInfo.userId)(0,s.CF)("不能和自己聊天哦～",!0,!1);else{if(!s.EA.$checkUserLogin()){var e=this.properties.item,t={itemDO:{soldPrice:e.itemDO.strPrice,transportFee:(e.itemDO.posePrice/100).toFixed(2),itemId:e.itemDO.itemId,imageInfos:e.itemDO.imageUrls.map((function(e){return{url:e}}))},sellerDO:{nick:e.userInfo.idleUserBaseDO.snsNick,sellerId:e.userInfo.userId}};(0,s.RD)(s.rT,t)}(0,s.uv)(this.properties.item.itemDO.itemId,this.properties.item.userInfo.userId,!0)}},generatePostText:function(e){return"true"===e.onlyTakeSelf?"可自提":"1"===e.freeShipping?"包邮":"1"===e.deliverToStore?"到店发货":"true"===e.item_need_freight?"智能运费":"1"===e.supportFreight?"支持邮寄":"无需邮寄"},onItemAppear:function(){this.hasAppear||((0,s.Ko)("/idleFishWechatMiniProgram.wanttoby.Productcard_exp",{itemId:this.data.itemDO.itemId,type:this.data.type}),this.hasAppear=!0)},onGroupTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.wanttoby.Productcard_clk",{itemId:this.data.itemDO.itemId,type:4})}}})}},function(e){e.O(0,[9986,2993],(function(){return"8iUl",e(e.s="8iUl")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-recommend-square/components/item/index.js'});require("sub-package-market/pages/buyer-recommend-square/components/item/index.js");$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-buyer-recommend-square'])
Z([3,'#FFFFFF'])
Z([3,'onBack'])
Z([1,true])
Z(z[3])
Z([3,'buyer-recommend-square'])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'container'])
Z(z[3])
Z([3,'widthFix'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01zmuQyV1Tt70mI1ZvS_!!6000000002439-2-tps-1125-348.png'])
Z([3,'750'])
Z([3,'item-list-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'itemList']])
Z([3,'itemId'])
Z([[7],[3,'groupId']])
Z([[7],[3,'item']])
Z([3,'loadMoreAppearHandler'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[2,'!'],[[7],[3,'isError']]]])
Z([3,'onMainButtonTap'])
Z([3,'main-button-container'])
Z([3,'onMainButtonAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./sub-package-market/pages/buyer-recommend-square/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var fOE=_n('view')
_rz(z,fOE,'class',0,e,s,gg)
var oRE=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
_(fOE,oRE)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,6,e,s,gg)){cPE.wxVkey=1
var cSE=_n('loading')
_(cPE,cSE)
}
else if(_oz(z,7,e,s,gg)){cPE.wxVkey=2
}
else{cPE.wxVkey=3
var oTE=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
var lUE=_mz(z,'fish-image',['mode',10,'src',1,'width',2],[],e,s,gg)
_(oTE,lUE)
var aVE=_n('view')
_rz(z,aVE,'class',13,e,s,gg)
var tWE=_v()
_(aVE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_mz(z,'item',['groupId',18,'item',1],[],oZE,bYE,gg)
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=4
_2z(z,16,eXE,e,s,gg,tWE,'item','index','itemId')
var c4E=_n('appear')
_rz(z,c4E,'bind:appear',20,e,s,gg)
_(aVE,c4E)
_(oTE,aVE)
_(cPE,oTE)
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,21,e,s,gg)){hQE.wxVkey=1
var h5E=_mz(z,'view',['catch:tap',22,'class',1],[],e,s,gg)
var o6E=_n('appear')
_rz(z,o6E,'bind:appear',24,e,s,gg)
_(h5E,o6E)
_(hQE,h5E)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
cPE.wxXCkey=3
hQE.wxXCkey=1
hQE.wxXCkey=3
_(r,fOE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-recommend-square/index.wxml'] = [$gwx3_XC_8, './sub-package-market/pages/buyer-recommend-square/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-recommend-square/index.wxml'] = $gwx3_XC_8( './sub-package-market/pages/buyer-recommend-square/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-recommend-square/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-recommend-square/index.js";define("sub-package-market/pages/buyer-recommend-square/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[3282],{fZwb:function(t,a,e){var i=e("BDsD"),n=e("3+UJ");Page({chatId:"",level4CateId:"",openId:"",unionId:"",tabList:[],data:{groupCodeName:"",itemList:[],pageNumber:1,pageSize:10,totalCount:0,isMoreLoading:!0,isError:!1,isLoading:!0,cateStr:"",tabList:[]},onLoad:function(t){var a=this,e=t.chatId,i=t.level4CateId,o=t.tabList;this.tabList=JSON.parse(decodeURIComponent(o)),this.chatId=e||"",this.level4CateId=i||this.tabList[0].cateId,this.setData({tabList:this.tabList,cateStr:this.tabList.map((function(t){return t.name})).join("、")}),n.EA.$getWxOpenIdInfo().then((function(t){a.openId=t.openId||"",a.unionId=t.unionId||"",a.getFeedsData()}))},getFeedsData:function(){var t=this;(0,n.Up)({api:"mtop.taobao.idle.wx.want.buy.reco.feeds",v:"1.0",data:{chatId:this.chatId,openId:this.openId,unionId:this.unionId,level4CateId:this.level4CateId,pageNo:this.data.pageNumber,pageSize:this.data.pageSize}}).then((function(a){t.setData({groupCodeName:a.data.groupCodeName||"闲置群宝贝",itemList:(0,i.ev)((0,i.ev)([],t.data.itemList,!0),a.data.data,!0),totalCount:a.data.totalCount,isLoading:!1})})).catch((function(a){t.setData({isLoading:!1,isError:!0,isMoreLoading:!1})}))},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},onMainButtonTap:function(){(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.guide_clk"),(0,n.WO)("/sub-package-market/pages/buyer-publisher/index?chatId="+this.chatId)},loadMoreAppearHandler:function(){var t=this;this.data.pageNumber*this.data.pageSize>=this.data.totalCount?this.setData({isMoreLoading:!1}):this.setData({pageNumber:this.data.pageNumber+1},(function(){t.getFeedsData()}))},onMainButtonAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.guide_exp")}})}},function(t){t.O(0,[9986,2993],(function(){return"fZwb",t(t.s="fZwb")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/buyer-recommend-square/index.js'});require("sub-package-market/pages/buyer-recommend-square/index.js");$gwx3_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_9 || [];
function gz$gwx3_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'10000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_9=true;
var x=['./sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_9_1()
var o8E=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
_(r,o8E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.wxml'] = [$gwx3_XC_9, './sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.wxml'] = $gwx3_XC_9( './sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.js";define("sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8932],{"1AyO":function(){Component({properties:{visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(t){this.setData({show:t})}},methods:{onClose:function(){this.setData({show:!1})},onTapMainButton:function(t){"confirm"===t.currentTarget.dataset.type?this.triggerEvent("confirmDelete"):this.setData({show:!1})}}})}},function(t){t(t.s="1AyO")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.js'});require("sub-package-market/pages/buyer-square/components/delete-confirm-drawer/index.js");$gwx3_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_10 || [];
function gz$gwx3_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'10000'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_10=true;
var x=['./sub-package-market/pages/buyer-square/components/edit-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_10_1()
var a0E=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
_(r,a0E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/edit-drawer/index.wxml'] = [$gwx3_XC_10, './sub-package-market/pages/buyer-square/components/edit-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/edit-drawer/index.wxml'] = $gwx3_XC_10( './sub-package-market/pages/buyer-square/components/edit-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/edit-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/edit-drawer/index.js";define("sub-package-market/pages/buyer-square/components/edit-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[3233],{CHfu:function(){Component({properties:{visible:{type:Boolean,value:!1}},methods:{onTapButton:function(e){this.triggerEvent("onTapEditDrawer",e.currentTarget.dataset)}}})}},function(e){e(e.s="CHfu")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/edit-drawer/index.js'});require("sub-package-market/pages/buyer-square/components/edit-drawer/index.js");$gwx3_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_11 || [];
function gz$gwx3_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_11=true;
var x=['./sub-package-market/pages/buyer-square/components/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/filter/index.wxml'] = [$gwx3_XC_11, './sub-package-market/pages/buyer-square/components/filter/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/filter/index.wxml'] = $gwx3_XC_11( './sub-package-market/pages/buyer-square/components/filter/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/filter/index.js";define("sub-package-market/pages/buyer-square/components/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2472],{fBmv:function(){Component({properties:{filterList:{type:Array,value:[]},activeFilterIndex:{type:Number,value:0},totalBarHeight:{type:Number,value:0},showNavBar:{type:Boolean,value:!1}},data:{className:[]},observers:{filterList:function(t){t&&this.setData({className:t.map((function(e,a){return 0===a?{activeBoxName:"text-box-active-first",activeTextName:"text-active-first",boxName:"text-box",textName:"text"}:a===t.length-1?{activeBoxName:"text-box-active-last",activeTextName:"text-active-last",boxName:"text-box",textName:"text"}:{activeBoxName:"text-box-active",activeTextName:"text-active",boxName:"text-box",textName:"text"}}))})}},methods:{onFilterItemTap:function(t){this.triggerEvent("filterChange",t.currentTarget.dataset)}}})}},function(t){t(t.s="fBmv")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/filter/index.js'});require("sub-package-market/pages/buyer-square/components/filter/index.js");$gwx3_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_12 || [];
function gz$gwx3_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemAppear'])
Z([3,'item-container'])
Z([[2,'&&'],[[7],[3,'sellerDataForShow']],[[2,'>'],[[6],[[7],[3,'sellerData']],[3,'length']],[1,0]]])
Z([3,'item'])
Z([[7],[3,'sellerDataForShow']])
Z([3,'*this'])
Z([3,'onSellerItemAppear'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'sellerData']],[[2,'>'],[[6],[[7],[3,'sellerData']],[3,'length']],[1,2]]],[[2,'!'],[[7],[3,'isShowAllComment']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_12=true;
var x=['./sub-package-market/pages/buyer-square/components/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_12_1()
var bCF=_n('appear')
_rz(z,bCF,'bind:appear',0,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',1,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,2,e,s,gg)){xEF.wxVkey=1
var fGF=_v()
_(xEF,fGF)
var cHF=function(oJF,hIF,cKF,gg){
var lMF=_mz(z,'appear',['bind:appear',6,'data-item',1],[],oJF,hIF,gg)
_(cKF,lMF)
return cKF
}
fGF.wxXCkey=4
_2z(z,4,cHF,e,s,gg,fGF,'item','index','*this')
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,8,e,s,gg)){oFF.wxVkey=1
}
xEF.wxXCkey=1
xEF.wxXCkey=3
oFF.wxXCkey=1
_(bCF,oDF)
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/item/index.wxml'] = [$gwx3_XC_12, './sub-package-market/pages/buyer-square/components/item/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/item/index.wxml'] = $gwx3_XC_12( './sub-package-market/pages/buyer-square/components/item/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/item/index.js";define("sub-package-market/pages/buyer-square/components/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[9225],{"8Q4P":function(e,t,r){var i=r("BDsD"),a=r("Ae/L"),s=r("VTcP"),n=r("3+UJ"),l=r("m7Ni");Component({properties:{buyerDO:{type:Object,value:{}},sellerDO:{type:Array,value:[]},index:{type:Number,value:0},currentTab:{type:Object,value:{}}},data:{buyerData:{},sellerData:[],isShowAllComment:!1,sellerDataForShow:[]},observers:{buyerDO:function(e){this.setData({buyerData:(0,i.pi)((0,i.pi)({},e),{publishTime:(0,a.S)(e.publishTime).format("MM-DD")})})},sellerDO:function(e){var t=this,r=e.map((function(e){return(0,i.pi)((0,i.pi)({},e),{itemUrl:e.itemUrl+"&formScene=buyerSquare",commentTime:(0,a.S)(e.commentTime).format("MM-DD"),price:t.splitPrice(e.price).integerPart,priceInCent:t.splitPrice(e.price).decimalPart})}));this.setData({sellerData:r,sellerDataForShow:r.slice(0,2)})}},methods:{onSellButtonClick:function(e){(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.sell_clk",{type:this.properties.buyerDO.isSelf?"self":"notSelf"}),this.properties.buyerDO.isSelf?this.triggerEvent("editBuyGoods",{item:e.currentTarget.dataset.item,index:this.properties.index}):(this.triggerEvent("publishBuyGoods",{item:e.currentTarget.dataset.item,index:this.properties.index}),(0,n.hD)(l.JV.wantSell))},onItemTap:function(){(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.releasenote_clk",{index:this.properties.index,tab:this.properties.currentTab.name,type:this.properties.buyerDO.isSelf?"self":"notSelf"}),(0,n.WO)(this.properties.buyerDO.personalUrl)},splitPrice:function(e){var t=parseFloat(e).toFixed(2).split(".");return{integerPart:t[0],decimalPart:t[1]}},onSellerUserClick:function(e){(0,n.WO)(e.currentTarget.dataset.item.sellerPersonalUrl)},onSellerItemClick:function(e){var t=(0,s.e)(e.currentTarget.dataset.item.itemUrl);(0,n.ki)("/idleFishWechatMiniProgram.wanttoby.reply_clk",{itemId:t.query.id,releasenoteId:this.data.buyerDO.contentId}),(0,n.WO)(e.currentTarget.dataset.item.itemUrl)},onTapShowAll:function(){this.setData({isShowAllComment:!0,sellerDataForShow:this.data.sellerData})},onSellerItemAppear:function(e){var t=(0,s.e)(e.currentTarget.dataset.item.itemUrl);(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.reply_exp",{itemId:t.query.id,releasenoteId:this.data.buyerDO.contentId})},onItemAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.releasenote_exp",{index:this.properties.index,tab:this.properties.currentTab.name,type:this.properties.buyerDO.isSelf?"self":"notSelf"}),(0,n.Ko)("/idleFishWechatMiniProgram.wanttoby.sell_exp",{type:this.properties.buyerDO.isSelf?"self":"notSelf"})}}})}},function(e){e.O(0,[9986,2993],(function(){return"8Q4P",e(e.s="8Q4P")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/item/index.js'});require("sub-package-market/pages/buyer-square/components/item/index.js");$gwx3_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
function gz$gwx3_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'10000'])
Z([3,'comp-publish-items-drawer'])
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]])
Z([3,'items-container'])
Z([1,true])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'items']])
Z([3,'id'])
Z([3,'onItemAppear'])
Z([[7],[3,'item']])
Z([3,'loadMoreAppearHandler'])
Z([3,'onMainButtonAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_13=true;
var x=['./sub-package-market/pages/buyer-square/components/publish-items-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_13_1()
var tOF=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
var ePF=_n('view')
_rz(z,ePF,'class',2,e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,3,e,s,gg)){bQF.wxVkey=1
var oRF=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_mz(z,'appear',['bind:appear',10,'data-item',1],[],cVF,fUF,gg)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=4
_2z(z,8,oTF,e,s,gg,xSF,'item','index','id')
var oZF=_n('appear')
_rz(z,oZF,'bind:appear',12,e,s,gg)
_(oRF,oZF)
_(bQF,oRF)
}
else{bQF.wxVkey=2
}
var l1F=_n('appear')
_rz(z,l1F,'bind:appear',13,e,s,gg)
_(ePF,l1F)
bQF.wxXCkey=1
bQF.wxXCkey=3
_(tOF,ePF)
_(r,tOF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/publish-items-drawer/index.wxml'] = [$gwx3_XC_13, './sub-package-market/pages/buyer-square/components/publish-items-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/publish-items-drawer/index.wxml'] = $gwx3_XC_13( './sub-package-market/pages/buyer-square/components/publish-items-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/publish-items-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/publish-items-drawer/index.js";define("sub-package-market/pages/buyer-square/components/publish-items-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2790],{Fsp5:function(e,t,i){var a=i("3+UJ");Component({properties:{visible:{type:Boolean,value:!1},items:{type:Array,value:[]},isMoreLoading:{type:Boolean,value:!0}},methods:{onTapMainButton:function(){(0,a.ki)("/idleFishWechatMiniProgram.wanttoby.releasehalf_clk"),this.triggerEvent("onPublishNewGoods")},onTapWantSell:function(e){(0,a.ki)("/idleFishWechatMiniProgram.wanttoby.releasehalfsell_clk",{itemId:e.currentTarget.dataset.item.id}),this.triggerEvent("onTapWantSellItem",e.currentTarget.dataset)},onClose:function(){this.setData({visible:!1})},onItemAppear:function(e){(0,a.Ko)("/idleFishWechatMiniProgram.wanttoby.releasehalfsell_exp",{itemId:e.currentTarget.dataset.item.id})},onMainButtonAppear:function(){(0,a.Ko)("/idleFishWechatMiniProgram.wanttoby.releasehalf_exp")},loadMoreAppearHandler:function(){this.triggerEvent("loadMoreMyPublishItems")}}})}},function(e){e.O(0,[9986,2993],(function(){return"Fsp5",e(e.s="Fsp5")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/publish-items-drawer/index.js'});require("sub-package-market/pages/buyer-square/components/publish-items-drawer/index.js");$gwx3_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_14 || [];
function gz$gwx3_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'10000'])
Z([3,'comp-publish-success'])
Z([3,'atmosphere'])
Z([3,'widthFix'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01AL1lfQ1PNjOSLMZ3N_!!6000000001829-2-tps-1125-396.png'])
Z([3,'onClose'])
Z([3,'close-icon'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01Gf6W9V1rGgWTK7ml6_!!6000000005604-2-tps-72-72.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_14=true;
var x=['./sub-package-market/pages/buyer-square/components/publish-success-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_14_1()
var t3F=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
var e4F=_n('view')
_rz(z,e4F,'class',2,e,s,gg)
var b5F=_mz(z,'fish-image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(e4F,b5F)
var o6F=_mz(z,'fish-image',['bind:tap',6,'class',1,'mode',2,'src',3],[],e,s,gg)
_(e4F,o6F)
_(t3F,e4F)
_(r,t3F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/components/publish-success-drawer/index.wxml'] = [$gwx3_XC_14, './sub-package-market/pages/buyer-square/components/publish-success-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/components/publish-success-drawer/index.wxml'] = $gwx3_XC_14( './sub-package-market/pages/buyer-square/components/publish-success-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/components/publish-success-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/components/publish-success-drawer/index.js";define("sub-package-market/pages/buyer-square/components/publish-success-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[3573],{HkTN:function(){Component({properties:{visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(o){this.setData({show:o})}},methods:{onClose:function(){this.setData({show:!1})}}})}},function(o){o(o.s="HkTN")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/components/publish-success-drawer/index.js'});require("sub-package-market/pages/buyer-square/components/publish-success-drawer/index.js");$gwx3_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_15 || [];
function gz$gwx3_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-buyer-square'])
Z([[2,'?:'],[[7],[3,'showNavBar']],[1,'#fff285'],[1,'transparent']])
Z([3,'onBack'])
Z([1,false])
Z([1,true])
Z(z[4])
Z([3,'buyer-square'])
Z([[7],[3,'isPageLoading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[7],[3,'isPageError']]])
Z([3,'onScroll'])
Z([3,'scroll-container'])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([3,'header'])
Z([3,'widthFix'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01C6Nlap1ZCPmaW5G5Z_!!6000000003158-0-tps-1125-798.jpg'])
Z([3,'750'])
Z([[7],[3,'groupCodeName']])
Z(z[17])
Z([3,'small-icon'])
Z([3,'10'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN016R75Jd1OVgfbnEsNK_!!6000000001711-2-tps-28-20.png'])
Z([3,'14'])
Z([[7],[3,'activeFilterIndex']])
Z([3,'filterChange'])
Z([[7],[3,'filterList']])
Z([[7],[3,'showNavBar']])
Z([[7],[3,'totalBarHeight']])
Z([[6],[[6],[[7],[3,'itemsArray']],[[7],[3,'activeFilterIndex']]],[3,'isEmpty']])
Z([3,'content-container'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[6],[[7],[3,'itemsArray']],[[7],[3,'activeFilterIndex']]],[3,'feedsData']])
Z([3,'*this'])
Z([3,'editBuyGoods'])
Z([3,'publishBuyGoods'])
Z([[6],[[7],[3,'item']],[3,'buyerDO']])
Z([[6],[[7],[3,'filterList']],[[7],[3,'activeFilterIndex']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'sellerList']])
Z([3,'loadMoreAppearHandler'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPageLoading']]],[[2,'!'],[[7],[3,'isPageError']]]])
Z([3,'onMainButtonAppear'])
Z([[7],[3,'isShowPublishSuccess']])
Z([3,'onTapEditDrawer'])
Z([[7],[3,'isShowEditDrawer']])
Z([3,'loadMoreMyPublishItems'])
Z([3,'onPublishNewGoods'])
Z([3,'onTapWantSellItem'])
Z([[7],[3,'isMyPublishMoreLoading']])
Z([[7],[3,'myPublishGoods']])
Z([[7],[3,'isShowPublishItemsDrawer']])
Z(z[6])
Z([[7],[3,'isShowLoginDrawer']])
Z([3,'confirmDelete'])
Z([[7],[3,'isShowConfirmDeleteDrawer']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_15=true;
var x=['./sub-package-market/pages/buyer-square/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_15_1()
var o8F=_n('view')
_rz(z,o8F,'class',0,e,s,gg)
var hAG=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'hasPlaceholder',2,'haveHandleBackAction',3,'showBackIcon',4,'slotName',5],[],e,s,gg)
_(o8F,hAG)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,7,e,s,gg)){f9F.wxVkey=1
var oBG=_n('loading')
_(f9F,oBG)
}
else if(_oz(z,8,e,s,gg)){f9F.wxVkey=2
}
else{f9F.wxVkey=3
var cCG=_mz(z,'scroll-view',['bindscroll',9,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var oDG=_n('view')
var aFG=_n('view')
_rz(z,aFG,'class',13,e,s,gg)
var bIG=_mz(z,'fish-image',['mode',14,'src',1,'width',2],[],e,s,gg)
_(aFG,bIG)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,17,e,s,gg)){tGG.wxVkey=1
}
var eHG=_v()
_(aFG,eHG)
if(_oz(z,18,e,s,gg)){eHG.wxVkey=1
var oJG=_mz(z,'fish-image',['class',19,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(eHG,oJG)
}
tGG.wxXCkey=1
eHG.wxXCkey=1
eHG.wxXCkey=3
_(oDG,aFG)
var xKG=_mz(z,'filter',['activeFilterIndex',24,'bind:filterChange',1,'filterList',2,'showNavBar',3,'totalBarHeight',4],[],e,s,gg)
_(oDG,xKG)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,29,e,s,gg)){lEG.wxVkey=1
}
else{lEG.wxVkey=2
var oLG=_n('view')
_rz(z,oLG,'class',30,e,s,gg)
var fMG=_v()
_(oLG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_mz(z,'item',['bind:editBuyGoods',35,'bind:publishBuyGoods',1,'buyerDO',2,'currentTab',3,'index',4,'sellerDO',5],[],oPG,hOG,gg)
_(cQG,lSG)
return cQG
}
fMG.wxXCkey=4
_2z(z,33,cNG,e,s,gg,fMG,'item','index','*this')
var aTG=_n('appear')
_rz(z,aTG,'bind:appear',41,e,s,gg)
_(oLG,aTG)
_(lEG,oLG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
_(cCG,oDG)
_(f9F,cCG)
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,42,e,s,gg)){c0F.wxVkey=1
var tUG=_n('appear')
_rz(z,tUG,'bind:appear',43,e,s,gg)
_(c0F,tUG)
}
var eVG=_n('publish-success-drawer')
_rz(z,eVG,'visible',44,e,s,gg)
_(o8F,eVG)
var bWG=_mz(z,'edit-drawer',['bind:onTapEditDrawer',45,'visible',1],[],e,s,gg)
_(o8F,bWG)
var oXG=_mz(z,'publish-items-drawer',['bind:loadMoreMyPublishItems',47,'bind:onPublishNewGoods',1,'bind:onTapWantSellItem',2,'isMoreLoading',3,'items',4,'visible',5],[],e,s,gg)
_(o8F,oXG)
var xYG=_mz(z,'half-screen-login',['loginSource',53,'showLogin',1],[],e,s,gg)
_(o8F,xYG)
var oZG=_mz(z,'confirm-delete-drawer',['bind:confirmDelete',55,'visible',1],[],e,s,gg)
_(o8F,oZG)
f9F.wxXCkey=1
f9F.wxXCkey=3
f9F.wxXCkey=3
c0F.wxXCkey=1
c0F.wxXCkey=3
_(r,o8F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/buyer-square/index.wxml'] = [$gwx3_XC_15, './sub-package-market/pages/buyer-square/index.wxml'];else __wxAppCode__['sub-package-market/pages/buyer-square/index.wxml'] = $gwx3_XC_15( './sub-package-market/pages/buyer-square/index.wxml' );
	;__wxRoute = "sub-package-market/pages/buyer-square/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/buyer-square/index.js";define("sub-package-market/pages/buyer-square/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8774],{ljuq:function(t,a,e){var i=e("BDsD"),s=e("3+UJ");Page({openId:"",unionId:"",chatId:"",cateId:"",firstTime:!0,scrollHeight:0,data:{isShowPublishSuccess:!1,isPageLoading:!0,isPageError:!1,filterList:[],activeFilterIndex:0,groupCodeName:"",buyerDataList:[],isShowEditDrawer:!1,isShowPublishItemsDrawer:!1,isShowConfirmDeleteDrawer:!1,activeItem:{},myPublishGoods:[],showNavBar:!1,itemListContainerStyle:"border-radius: 24rpx 24rpx 0 0;",itemsArray:[],totalBarHeight:0,activeItemIndex:0,myUserInfo:{},activeFeeds:{},isShowLoginDrawer:!0,isLogin:!1,myPublishPageNumber:1,myPublishHasNext:!0,isMyPublishMoreLoading:!0},onLoad:function(t){var a=this,e=t.chatId,i=t.showPublishSuccess,d=t.cateId,n=s.fx.getNavigationInfoSync(),r=n.statusBarHeight+("android"===n.platform?48:44);this.setData({totalBarHeight:r}),this.chatId=e,this.cateId=d||0,s.EA.$checkUserLogin()?this.setData({isLogin:!0,isShowLoginDrawer:!1}):this.setData({isLogin:!1,isShowLoginDrawer:!0}),(0,s.oA)(i)&&this.setData({isShowPublishSuccess:!0}),e?s.EA.$getWxOpenIdInfo().then((function(t){a.openId=t.openId||"",a.unionId=t.unionId||"",a.getHeaderData()})):this.setData({isPageLoading:!1,isPageError:!0})},onShow:function(){this.data.isLogin&&(this.getMyPublishGoods(),this.getMyInfo())},loadMoreAppearHandler:function(){var t,a,e=this;this.data.itemsArray[this.data.activeFilterIndex].pageNumber*this.data.itemsArray[this.data.activeFilterIndex].pageSize>=this.data.itemsArray[this.data.activeFilterIndex].totalCount?this.setData(((t={})["itemsArray["+this.data.activeFilterIndex+"].isMoreLoading"]=!1,t)):this.setData(((a={})["itemsArray["+this.data.activeFilterIndex+"].pageNumber"]=this.data.itemsArray[this.data.activeFilterIndex].pageNumber+1,a["itemsArray["+this.data.activeFilterIndex+"].isMoreLoading"]=!0,a),(function(){e.getFeedsData(e.data.itemsArray[e.data.activeFilterIndex].cateId)}))},getMyPublishGoods:function(){var t=this;(0,s.Up)({api:"mtop.taobao.idle.wx.user.publish.items",v:"9.3",data:{pageNumber:this.data.myPublishPageNumber},needLogin:!0}).then((function(a){t.setData({myPublishGoods:(0,i.ev)((0,i.ev)([],t.data.myPublishGoods,!0),a.data.itemCards,!0),myPublishHasNext:a.data.nextPage})})).catch((function(a){t.setData({isMyPublishMoreLoading:!1})}))},handleSubmit:function(){(0,s.ki)("/idleFishWechatMiniProgram.wanttoby.buy_clk"),this.data.isLogin?(0,s.WO)("/sub-package-market/pages/buyer-publisher/index?chatId="+this.chatId):this.setData({isShowLoginDrawer:!0})},getHeaderData:function(){var t=this;(0,s.Up)({api:"mtop.taobao.idle.wx.want.buy.square.header",v:"1.0",data:{chatId:this.chatId,openId:this.openId,unionId:this.unionId}}).then((function(a){t.setData({isPageLoading:!1,isPageError:!1,groupCodeName:a.data.data.groupCodeName,filterList:a.data.data.tabList,itemsArray:a.data.data.tabList.map((function(t){return(0,i.pi)((0,i.pi)({},t),{feedsData:[],pageNumber:1,pageSize:10,totalCount:0,isMoreLoading:!0,isEmpty:!1})})),activeFilterIndex:t.generateActiveFilterIndex(a.data.data.tabList)},(function(){t.getFeedsData(t.cateId)}))})).catch((function(a){t.setData({isPageLoading:!1,isPageError:!0})}))},getFeedsData:function(t){var a=this;(0,s.Up)({api:"mtop.taobao.idle.wx.want.buy.square.feeds",v:"1.0",data:{chatId:this.chatId,openId:this.openId,unionId:this.unionId,cateId:t,pageNum:this.data.itemsArray[this.data.activeFilterIndex].pageNumber,pageSize:this.data.itemsArray[this.data.activeFilterIndex].pageSize}}).then((function(t){var e,s;a.setData(((e={})["itemsArray["+a.data.activeFilterIndex+"].feedsData"]=(0,i.ev)((0,i.ev)([],a.data.itemsArray[a.data.activeFilterIndex].feedsData,!0),t.data.data,!0),e["itemsArray["+a.data.activeFilterIndex+"].totalCount"]=t.data.totalCount,e),(function(){var t;a.setData(((t={})["itemsArray["+a.data.activeFilterIndex+"].isMoreLoading"]=!1,t))})),0===a.data.itemsArray[a.data.activeFilterIndex].feedsData.length&&0===t.data.data.length&&a.setData(((s={})["itemsArray["+a.data.activeFilterIndex+"].isEmpty"]=!0,s))})).catch((function(t){var e,i;a.setData(((e={})["itemsArray["+a.data.activeFilterIndex+"].isMoreLoading"]=!1,e)),0===a.data.itemsArray[a.data.activeFilterIndex].feedsData.length&&a.setData(((i={})["itemsArray["+a.data.activeFilterIndex+"].isEmpty"]=!0,i))}))},onTapEditDrawer:function(t){"edit"===t.detail.type?this.editComment():"delete"===t.detail.type?this.deleteComment():this.setData({isShowEditDrawer:!1})},publishBuyGoods:function(t){this.data.isLogin?this.setData({activeItem:t.detail.item,isShowPublishItemsDrawer:!0,activeItemIndex:t.detail.index}):this.setData({isShowLoginDrawer:!0})},editBuyGoods:function(t){this.data.isLogin?this.setData({activeItem:t.detail.item,isShowEditDrawer:!0,activeItemIndex:t.detail.index}):this.setData({isShowLoginDrawer:!0})},editComment:function(){(0,s.WO)("/sub-package-market/pages/buyer-publisher/index?postId="+this.data.activeItem.postId+"&contentId="+this.data.activeItem.contentId+"&chatId="+this.chatId)},deleteComment:function(){this.setData({isShowConfirmDeleteDrawer:!0})},confirmDelete:function(){var t=this;(0,s.Up)({api:"mtop.taobao.idle.wx.want.buy.delete",v:"1.0",data:{openId:this.openId,unionId:this.unionId,contentId:this.data.activeItem.contentId,postId:this.data.activeItem.postId}}).then((function(a){var e,i=t.data.itemsArray[t.data.activeFilterIndex].feedsData.filter((function(a){return a.buyerDO.contentId!==t.data.activeItem.contentId}));t.setData(((e={isShowConfirmDeleteDrawer:!1,isShowEditDrawer:!1})["itemsArray["+t.data.activeFilterIndex+"].feedsData"]=i,e))})).catch((function(t){(0,s.CF)("删除失败，请稍后重试～")}))},onTapWantSellItem:function(t){var a=this,e=s.EA.$getUserId(),i={avatarUrl:this.data.myUserInfo.avatar,commentTime:Date.now(),itemDesc:t.detail.item.title,itemPicUrl:t.detail.item.picUrl,itemUrl:"/pages/item-detail/index?id="+t.detail.item.id+"&formScene=buyerSquare",price:t.detail.item.price,sellerNick:this.data.myUserInfo.nick,sellerPersonalUrl:"/pages/personal/index?userId="+e},d=this.data.itemsArray[this.data.activeFilterIndex].feedsData.find((function(t){return t.buyerDO.contentId===a.data.activeItem.contentId}));d.sellerList.unshift(i),(0,s.Up)({api:"mtop.taobao.idle.wx.want.buy.comment",v:"1.0",data:{openId:this.openId,unionId:this.unionId,contentId:this.data.activeItem.contentId,postId:this.data.activeItem.postId,chatId:this.chatId,itemId:t.detail.item.id}}).then((function(t){var e;(0,s.CF)("求购回复成功～",!0,!1),a.setData(((e={isShowPublishItemsDrawer:!1})["itemsArray["+a.data.activeFilterIndex+"].feedsData["+a.data.activeItemIndex+"]"]=d,e))})).catch((function(t){"ITEM_ALREADY_COMMENT"===t.data.errorCode?(0,s.CF)(t.data.errorMsg,!0,!1):(0,s.CF)("发布失败，请稍后重试～",!0,!1)}))},filterChange:function(t){var a=this;this.data.activeFilterIndex!==t.detail.index&&this.setData({activeFilterIndex:t.detail.index,scrollTop:this.scrollHeight>(0,s.Lj)(418)-this.data.totalBarHeight?(0,s.Lj)(418)-this.data.totalBarHeight:this.scrollHeight},(function(){0===a.data.itemsArray[a.data.activeFilterIndex].feedsData.length&&a.getFeedsData(a.data.filterList[a.data.activeFilterIndex].cateId)}))},generateActiveFilterIndex:function(t){for(var a=0;a<t.length;a++)if(String(t[a].cateId)===this.cateId)return a;return 0},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},onScroll:function(t){this.scrollHeight=t.detail.scrollTop,(0,s.E7)(t.detail.scrollTop+this.data.totalBarHeight)+68>532?this.setData({showNavBar:!0}):this.setData({showNavBar:!1})},getMyInfo:function(){var t=this;(0,s.Up)({api:"mtop.idle.wx.user.page.my",v:"1.0",data:{},ecode:0}).then((function(a){t.setData({myUserInfo:{avatar:a.data.module.base.avatar.avatar,nick:a.data.module.base.snsNick||a.data.module.base.displayNick}})})).catch((function(t){}))},onPublishNewGoods:function(){(0,s.WO)("/sub-package-seller/pages/publisher/index?formSence=buyerSquare&chatId="+this.chatId+"&contentId="+this.data.activeItem.contentId+"&postId="+this.data.activeItem.postId)},onMainButtonAppear:function(){(0,s.Ko)("/idleFishWechatMiniProgram.wanttoby.buy_exp")},loadMoreMyPublishItems:function(){var t=this;this.data.myPublishHasNext?this.setData({myPublishPageNumber:this.data.myPublishPageNumber+1},(function(){t.getMyPublishGoods})):this.setData({isMyPublishMoreLoading:!1})}})}},function(t){t.O(0,[9986,2993],(function(){return"ljuq",t(t.s="ljuq")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/buyer-square/index.js'});require("sub-package-market/pages/buyer-square/index.js");$gwx3_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_16 || [];
function gz$gwx3_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner-container'])
Z([3,'banner-bcg'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01zXv0hl26UAQwYWovC_!!6000000007664-0-tps-1125-528.jpg'])
Z([[2,'>'],[[6],[[6],[[7],[3,'header']],[3,'groupList']],[3,'length']],[1,1]])
Z([3,'onSelectTap'])
Z([3,'select'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01UFU9gg1UYKdPYpnPz_!!6000000002529-2-tps-150-66.png'])
Z([3,'height: 44rpx; width: 100rpx;'])
Z([[6],[[7],[3,'header']],[3,'introduceUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_16=true;
var x=['./sub-package-market/pages/group-shelf/components/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_16_1()
var c2G=_n('view')
_rz(z,c2G,'class',0,e,s,gg)
var c5G=_mz(z,'fish-image',['class',1,'src',1],[],e,s,gg)
_(c2G,c5G)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,3,e,s,gg)){h3G.wxVkey=1
var o6G=_mz(z,'fish-image',['bind:tap',4,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(h3G,o6G)
}
var o4G=_v()
_(c2G,o4G)
if(_oz(z,9,e,s,gg)){o4G.wxVkey=1
}
h3G.wxXCkey=1
h3G.wxXCkey=3
o4G.wxXCkey=1
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/banner/index.wxml'] = [$gwx3_XC_16, './sub-package-market/pages/group-shelf/components/banner/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/banner/index.wxml'] = $gwx3_XC_16( './sub-package-market/pages/group-shelf/components/banner/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/banner/index.js";define("sub-package-market/pages/group-shelf/components/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[296],{ukEc:function(t,e,i){var n=["https://gw.alicdn.com/imgextra/i1/O1CN01JWoi0V1iZ9xCf544x_!!6000000004426-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01h4lrUB1NKPGWFZa9O_!!6000000001551-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01YM6R2w1L8q1xSJGIM_!!6000000001255-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN017sU5pZ1GA959rsg8Y_!!6000000000581-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01ZicYj71FxmO4djFb2_!!6000000000554-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i1/O1CN011grrAk1WC0XlwQZVQ_!!6000000002751-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i1/O1CN01ssZc6P1r21qTShhP0_!!6000000005572-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01aBjSe024e7nLnKkgA_!!6000000007415-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01o1lQqZ25hA2JTJCDX_!!6000000007557-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i3/O1CN01uazZru1F3u4FvoDhO_!!6000000000432-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01zgGUbs1GUIVbUGZb7_!!6000000000625-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i3/O1CN011efJ6d1ou7mPMUsSi_!!6000000005284-2-tps-52-52.png"],o=i("3+UJ");Component({properties:{header:{type:Object,value:{}}},data:{aoi:"",peopleCount:"",itemCount:"",avatars:function(){for(var t,e,i=n,o=n.length;o--;)t=i[e=Math.floor((o+1)*Math.random())],i[e]=i[o],i[o]=t;return i.slice(0,3)}()},observers:{header:function(t){var e;t&&(this.setData({aoi:t.groupShelfName||"闲置宝贝",peopleCount:this.generateCount(t.peopleCount)+"群友",itemCount:this.generateCount(t.goodsCount)+"宝贝"}),(null===(e=t.groupList)||void 0===e?void 0:e.length)>0&&(0,o.Ko)("/idleFishWechatMiniProgram.group-shelf.switch_exp"))}},lifetimes:{},methods:{onRuleTap:function(){(0,o.WO)(this.properties.header.introduceUrl)},onSelectTap:function(){(0,o.ki)("/idleFishWechatMiniProgram.group-shelf.switch_clk"),this.triggerEvent("onSelectTap")},generateCount:function(t){return t?t<1e4?t.toString():(t/1e4).toFixed(1)+"万":"0"}}})}},function(t){t.O(0,[9986,2993],(function(){return"ukEc",t(t.s="ukEc")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/banner/index.js'});require("sub-package-market/pages/group-shelf/components/banner/index.js");$gwx3_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_17 || [];
function gz$gwx3_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter'])
Z([3,'onTypeClick'])
Z([3,'text-container'])
Z([3,'all'])
Z([3,'margin-left: 24rpx;'])
Z([[7],[3,'area']])
Z([[2,'==='],[[7],[3,'activeFilter']],[1,'all']])
Z(z[1])
Z(z[2])
Z([3,'only'])
Z([3,'margin-left: 28rpx;'])
Z([[7],[3,'currentGroupName']])
Z([[2,'==='],[[7],[3,'activeFilter']],[1,'only']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_17=true;
var x=['./sub-package-market/pages/group-shelf/components/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_17_1()
var a8G=_n('view')
_rz(z,a8G,'class',0,e,s,gg)
var t9G=_mz(z,'view',['bind:tap',1,'class',1,'data-type',2,'style',3],[],e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,5,e,s,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,6,e,s,gg)){bAH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
_(a8G,t9G)
var oBH=_mz(z,'view',['bind:tap',7,'class',1,'data-type',2,'style',3],[],e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,11,e,s,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,12,e,s,gg)){oDH.wxVkey=1
}
xCH.wxXCkey=1
oDH.wxXCkey=1
_(a8G,oBH)
_(r,a8G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/filter/index.wxml'] = [$gwx3_XC_17, './sub-package-market/pages/group-shelf/components/filter/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/filter/index.wxml'] = $gwx3_XC_17( './sub-package-market/pages/group-shelf/components/filter/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/filter/index.js";define("sub-package-market/pages/group-shelf/components/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8267],{FwSj:function(e,t,r){var i=r("3+UJ");Component({properties:{activeFilter:{type:String,value:"only"},area:{type:String,value:""},currentGroupName:{type:String,value:""}},lifetimes:{ready:function(){(0,i.Ko)("/idleFishWechatMiniProgram.group-shelf.selectExt")}},methods:{onTypeClick:function(e){this.triggerEvent("changeFilter",e.currentTarget.dataset.type)}}})}},function(e){e.O(0,[9986,2993],(function(){return"FwSj",e(e.s="FwSj")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/filter/index.js'});require("sub-package-market/pages/group-shelf/components/filter/index.js");$gwx3_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_18 || [];
function gz$gwx3_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'comp-get-items-drawer'])
Z([3,''])
Z(z[2])
Z([[7],[3,'show']])
Z([3,'10000'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN012DKvV71HnMesqEKho_!!6000000000802-2-tps-705-351.png'])
Z([3,'width: 470rpx; height: 234rpx; position: absolute; top: -178rpx;'])
Z([[7],[3,'showLoginGuide']])
Z([3,'handleTap'])
Z([3,'comp-login-guide'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01tXOIrq1LFFaZhbgLA_!!6000000001269-2-tps-360-417.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_18=true;
var x=['./sub-package-market/pages/group-shelf/components/get-items-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_18_1()
var cFH=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'text4Left',1,'text4Right',2,'visible',3,'zindex',4],[],e,s,gg)
var oHH=_mz(z,'fish-image',['src',6,'style',1],[],e,s,gg)
_(cFH,oHH)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,8,e,s,gg)){hGH.wxVkey=1
var cIH=_mz(z,'fish-image',['bind:tap',9,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hGH,cIH)
}
hGH.wxXCkey=1
hGH.wxXCkey=3
_(r,cFH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/get-items-drawer/index.wxml'] = [$gwx3_XC_18, './sub-package-market/pages/group-shelf/components/get-items-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/get-items-drawer/index.wxml'] = $gwx3_XC_18( './sub-package-market/pages/group-shelf/components/get-items-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/get-items-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/get-items-drawer/index.js";define("sub-package-market/pages/group-shelf/components/get-items-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6228],{kWiX:function(e,i,s){var o=s("3+UJ");Component({properties:{visible:{type:Boolean,value:!1}},data:{show:!1,showLoginGuide:!0},ready:function(){var e=this;(0,o.Ko)("/idleFishWechatMiniProgram.group-shelf.supply_surges_exp"),setTimeout((function(){e.setData({showLoginGuide:!1})}),4500)},observers:{visible:function(e){this.setData({show:e})}},methods:{onClose:function(){(0,o.ki)("/idleFishWechatMiniProgram.group-shelf.supply_surges_clk",{type:0}),this.setData({show:!1})},handleTap:function(){(0,o.ki)("/idleFishWechatMiniProgram.group-shelf.supply_surges_clk",{type:1}),this.triggerEvent("login")}}})}},function(e){e.O(0,[9986,2993],(function(){return"kWiX",e(e.s="kWiX")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/get-items-drawer/index.js'});require("sub-package-market/pages/group-shelf/components/get-items-drawer/index.js");$gwx3_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_19 || [];
function gz$gwx3_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'show']])
Z([3,'guide'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01XqXD1E1OAcQwYsjSG_!!6000000001665-2-tps-738-1311.png'])
Z([a,[3,'right:'],[[6],[[7],[3,'cardStyle']],[3,'right']],[3,'rpx; top:'],[[6],[[7],[3,'cardStyle']],[3,'top']],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_19=true;
var x=['./sub-package-market/pages/group-shelf/components/guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_19_1()
var lKH=_mz(z,'t-overlay',['bind:tap',0,'visible',1],[],e,s,gg)
var aLH=_mz(z,'fish-image',['class',2,'mode',1,'src',2,'style',3],[],e,s,gg)
_(lKH,aLH)
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/guide/index.wxml'] = [$gwx3_XC_19, './sub-package-market/pages/group-shelf/components/guide/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/guide/index.wxml'] = $gwx3_XC_19( './sub-package-market/pages/group-shelf/components/guide/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/guide/index.js";define("sub-package-market/pages/group-shelf/components/guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[402],{bs81:function(t,e,n){var i=n("BDsD"),o=n("3+UJ");Component({data:{show:!1,cardStyle:{}},attached:function(){this.checkGuide()},methods:{checkGuide:function(){return(0,i.mG)(this,void 0,void 0,(function(){var t,e,n,s,r,c,u,d,a,h=this;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return[4,this.isAddedToMyProgram()];case 1:return t=i.sent(),[4,o.tO.get(o.v_)];case 2:return e=i.sent(),t||e||(n=wx.getMenuButtonBoundingClientRect(),s=n.left,r=n.right,c=n.bottom,u=o.OB.windowWidth,d=(0,o.E7)((r-s)/4*3+(u-r))-100,a=(0,o.E7)(c)-74,this.setData({show:!0,cardStyle:{right:d,top:a}},(function(){(0,o.Ko)("/idleFishWechatMiniProgram.group-shelf.add_exp"),setTimeout((function(){h.setData({show:!1})}),3e3)})),o.tO.set(o.v_,(new Date).getTime())),[2]}}))}))},handleClose:function(){this.setData({show:!1})},isAddedToMyProgram:function(){return new Promise((function(t){wx.canIUse("checkIsAddedToMyMiniProgram")?wx.checkIsAddedToMyMiniProgram({success:function(e){t(e.added)},fail:function(){t(!1)}}):t(!0)}))}}})}},function(t){t.O(0,[9986,2993],(function(){return"bs81",t(t.s="bs81")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/guide/index.js'});require("sub-package-market/pages/group-shelf/components/guide/index.js");$gwx3_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_20 || [];
function gz$gwx3_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemAppear'])
Z([3,'onItemTap'])
Z([3,'onUserTap'])
Z([3,'user-info'])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z(z[4])
Z([[7],[3,'tag']])
Z([[2,'!=='],[[6],[[7],[3,'itemDO']],[3,'strPrice']],[1,'价格私聊']])
Z([[2,'!'],[[7],[3,'isExpanded']]])
Z([[2,'==='],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'image'])
Z([[7],[3,'showImageList']])
Z([3,'imageUrl'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'imageList']],[3,'length']],[[6],[[7],[3,'showImageList']],[3,'length']]],[1,0]]])
Z([[7],[3,'groupName']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_20=true;
var x=['./sub-package-market/pages/group-shelf/components/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_20_1()
var eNH=_n('appear')
_rz(z,eNH,'bind:appear',0,e,s,gg)
var bOH=_n('view')
_rz(z,bOH,'bind:tap',1,e,s,gg)
var cTH=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var hUH=_v()
_(cTH,hUH)
var oVH=function(oXH,cWH,lYH,gg){
var t1H=_v()
_(lYH,t1H)
if(_oz(z,7,oXH,cWH,gg)){t1H.wxVkey=1
}
t1H.wxXCkey=1
return lYH
}
hUH.wxXCkey=2
_2z(z,5,oVH,e,s,gg,hUH,'tag','index','tag')
_(bOH,cTH)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,8,e,s,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,9,e,s,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(bOH,oRH)
if(_oz(z,10,e,s,gg)){oRH.wxVkey=1
}
else{oRH.wxVkey=2
var e2H=_v()
_(oRH,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_v()
_(o6H,c8H)
if(_oz(z,15,x5H,o4H,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
return o6H
}
e2H.wxXCkey=2
_2z(z,13,b3H,e,s,gg,e2H,'image','index','imageUrl')
}
var fSH=_v()
_(bOH,fSH)
if(_oz(z,16,e,s,gg)){fSH.wxVkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
oRH.wxXCkey=1
fSH.wxXCkey=1
_(eNH,bOH)
_(r,eNH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/item/index.wxml'] = [$gwx3_XC_20, './sub-package-market/pages/group-shelf/components/item/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/item/index.wxml'] = $gwx3_XC_20( './sub-package-market/pages/group-shelf/components/item/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/item/index.js";define("sub-package-market/pages/group-shelf/components/item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6826],{Pyfx:function(e,t,i){var r=i("BDsD"),s=i("3+UJ"),a=i("m7Ni");Component({properties:{item:{type:Object,value:{}},groupId:{type:String,value:""},activeFilter:{type:String,value:""}},data:{isExpanded:!0,imageList:[],showImageList:[],groupName:"",itemDO:{},tagList:[],userInfo:{},postText:"",type:""},observers:{item:function(e){if(e){var t=(0,s.As)(e.itemDO.imageInfos).map((function(t,i){return(0,r.pi)((0,r.pi)({},t),{imageUrl:e.itemDO.imageUrls[i]})}));this.setData({imageList:t,showImageList:t.slice(0,3),itemDO:e.itemDO,groupName:e.groupName,tagList:e.tagList,userInfo:e.userInfo,postText:this.generatePostText(e.itemDO.attributeMap),type:"all"===this.properties.activeFilter?"全部":"本群"})}}},lifetimes:{created:function(){this.hasAppear=!1},ready:function(){this.checkText()}},methods:{onPreviewImage:function(e){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:2,type:this.data.type});var t=(e.currentTarget||{}).dataset.index;wx.previewImage({current:this.data.imageList[t].imageUrl,urls:this.data.imageList.map((function(e){return e.imageUrl}))})},checkText:function(){var e=this;this.createSelectorQuery().select("#desc-text").boundingClientRect((function(t){t&&(t.height>88*s.OB.windowWidth/750?e.setData({isExpanded:!1}):e.setData({isExpanded:!0}))})).exec()},onItemTap:function(){var e;(0,s.hD)(a.JV.itemClick),(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:4,type:this.data.type});var t=(null===(e=this.properties.userInfo)||void 0===e?void 0:e.idleUserBaseDO)||{},i=t.fullAvatar,o=t.snsNick,n=this.properties.itemDO,p=n.strPrice,m={nickname:o,sellerAvatar:i,userId:n.userId,area:""};(0,s.BO)({itemId:this.properties.itemDO.itemId,optimizeUrl:this.properties.itemDO.imageUrls[0],item:(0,r.pi)((0,r.pi)((0,r.pi)({},this.properties.itemDO),m),{originPrice:(0,s.T4)(p)}),images:(0,s.As)(this.properties.itemDO.imageInfos)}),(0,s.WO)("/pages/item-detail/index?id="+this.data.itemDO.itemId+"&formScene=groupShelf&groupId="+this.properties.groupId)},onUserTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:0,type:this.data.type}),(0,s.WO)("/pages/personal/index?userId="+this.data.userInfo.userId)},onMessageTap:function(){if((0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:1,type:this.data.type}),s.EA.$getUserId()===this.data.userInfo.userId)(0,s.CF)("不能和自己聊天哦～",!0,!1);else{if(!s.EA.$checkUserLogin()){var e=this.properties.item,t={itemDO:{soldPrice:e.itemDO.strPrice,transportFee:(e.itemDO.posePrice/100).toFixed(2),itemId:e.itemDO.itemId,imageInfos:e.itemDO.imageUrls.map((function(e){return{url:e}}))},sellerDO:{nick:e.userInfo.idleUserBaseDO.snsNick,sellerId:e.userInfo.userId}};(0,s.RD)(s.rT,t)}(0,s.hD)(a.JV.iWant),(0,s.uv)(this.properties.item.itemDO.itemId,this.properties.item.userInfo.userId,!0)}},generatePostText:function(e){return"true"===e.onlyTakeSelf?"可自提":"1"===e.freeShipping?"包邮":"1"===e.deliverToStore?"到店发货":"true"===e.item_need_freight?"智能运费":"1"===e.supportFreight?"支持邮寄":"无需邮寄"},onItemAppear:function(){this.triggerEvent("itemAppear",this.properties.item),this.hasAppear||((0,s.Ko)("/idleFishWechatMiniProgram.group-shelf.ProductcardExp",{itemId:this.data.itemDO.itemId,type:this.data.type}),this.hasAppear=!0)},onGroupTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:3,type:this.data.type})}}})}},function(e){e.O(0,[9986,2993],(function(){return"Pyfx",e(e.s="Pyfx")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/item/index.js'});require("sub-package-market/pages/group-shelf/components/item/index.js");$gwx3_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_21 || [];
function gz$gwx3_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[2,'!'],[[7],[3,'isBannerLoading']]]],[[2,'!'],[[7],[3,'isError']]]])
Z([[2,'==='],[[7],[3,'mainButtonType']],[1,'UNSUB']])
Z([[2,'==='],[[7],[3,'mainButtonType']],[1,'UNLOGIN']])
Z([[2,'==='],[[7],[3,'mainButtonType']],[1,'UNLOGIN_IS_ABUNDANT_SUPPLY']])
Z([3,'exposure-image'])
Z([3,'85rpx'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01J6PORz1kVcAV5xaDz_!!6000000004689-2-tps-189-117.png'])
Z([3,'140rpx'])
Z([[2,'==='],[[7],[3,'mainButtonType']],[1,'NOT_IN_ALL_GROUP']])
Z([[2,'==='],[[7],[3,'mainButtonType']],[1,'NOT_IN_GROUP']])
Z([[7],[3,'showLoginGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_21=true;
var x=['./sub-package-market/pages/group-shelf/components/main-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_21_1()
var o0H=_v()
_(r,o0H)
if(_oz(z,0,e,s,gg)){o0H.wxVkey=1
var oBI=_n('view')
var lCI=_v()
_(oBI,lCI)
if(_oz(z,1,e,s,gg)){lCI.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){lCI.wxVkey=2
}
else if(_oz(z,3,e,s,gg)){lCI.wxVkey=3
var aDI=_mz(z,'fish-image',['class',4,'height',1,'src',2,'width',3],[],e,s,gg)
_(lCI,aDI)
}
else if(_oz(z,8,e,s,gg)){lCI.wxVkey=4
}
else if(_oz(z,9,e,s,gg)){lCI.wxVkey=5
}
else{lCI.wxVkey=6
}
lCI.wxXCkey=1
lCI.wxXCkey=3
_(o0H,oBI)
}
var cAI=_v()
_(r,cAI)
if(_oz(z,10,e,s,gg)){cAI.wxVkey=1
}
o0H.wxXCkey=1
o0H.wxXCkey=3
cAI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/main-button/index.wxml'] = [$gwx3_XC_21, './sub-package-market/pages/group-shelf/components/main-button/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/main-button/index.wxml'] = $gwx3_XC_21( './sub-package-market/pages/group-shelf/components/main-button/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/main-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/main-button/index.js";define("sub-package-market/pages/group-shelf/components/main-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6737],{"6kfL":function(t,e,i){var o=i("m7Ni"),a=i("3+UJ"),s=i("rjXF");Component({properties:{mainButtonType:{type:String,value:""},inGroup:{type:Boolean,value:!1}},data:{showLoginGuide:!1},observers:{},lifetimes:{attached:function(){this.checkLoginStorage()},ready:function(){this.properties.mainButtonType===s._.UNLOGIN?(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:0}):this.properties.mainButtonType===s._.UNLOGIN_IS_ABUNDANT_SUPPLY?(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.levitate_exp"):this.properties.mainButtonType===s._.SHARE?(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:this.data.inGroup?1:2}):this.properties.mainButtonType===s._.NOT_IN_GROUP?(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:3}):(0,a.Ko)("/idleFishWechatMiniProgram.group-shelf.subscribe_exp")}},methods:{checkLoginStorage:function(){var t=this,e=Date.now(),i=function(i){a.tO.get(i).then((function(o){if(!o||e-o>=864e5)a.tO.set(i,e),t.setData({showLoginGuide:!0}),t.delayDisappearGuide();else{var s=Date.now();a.tO.set(i,s),t.setData({showLoginGuide:!0}),t.delayDisappearGuide()}}))};this.properties.mainButtonType===s._.UNLOGIN?i(a.FQ):this.properties.mainButtonType===s._.UNLOGIN_IS_ABUNDANT_SUPPLY&&i(a.mC)},onMainButtonTap:function(t){this.properties.mainButtonType===s._.UNLOGIN&&this.data.showLoginGuide&&this.setData({showLoginGuide:!1}),"share"===t.target.dataset.type&&(0,a.hD)(o.JV.shareGroupShelf),"sub"===t.target.dataset.type&&(0,a.hD)(o.JV.subscribeGroupShelf),this.triggerEvent("onMainButtonTap",t.target.dataset.type)},delayDisappearGuide:function(){var t=this;setTimeout((function(){t.setData({showLoginGuide:!1})}),4500)}}})}},function(t){t.O(0,[9986,2993,7714],(function(){return"6kfL",t(t.s="6kfL")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/main-button/index.js'});require("sub-package-market/pages/group-shelf/components/main-button/index.js");$gwx3_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_22 || [];
function gz$gwx3_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'header']],[3,'introduceUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_22=true;
var x=['./sub-package-market/pages/group-shelf/components/old-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_22_1()
var eFI=_v()
_(r,eFI)
if(_oz(z,0,e,s,gg)){eFI.wxVkey=1
}
eFI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/old-banner/index.wxml'] = [$gwx3_XC_22, './sub-package-market/pages/group-shelf/components/old-banner/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/old-banner/index.wxml'] = $gwx3_XC_22( './sub-package-market/pages/group-shelf/components/old-banner/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/old-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/old-banner/index.js";define("sub-package-market/pages/group-shelf/components/old-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[9358],{fhta:function(t,e,i){var n=["https://gw.alicdn.com/imgextra/i1/O1CN01JWoi0V1iZ9xCf544x_!!6000000004426-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01h4lrUB1NKPGWFZa9O_!!6000000001551-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01YM6R2w1L8q1xSJGIM_!!6000000001255-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN017sU5pZ1GA959rsg8Y_!!6000000000581-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01ZicYj71FxmO4djFb2_!!6000000000554-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i1/O1CN011grrAk1WC0XlwQZVQ_!!6000000002751-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i1/O1CN01ssZc6P1r21qTShhP0_!!6000000005572-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i4/O1CN01aBjSe024e7nLnKkgA_!!6000000007415-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01o1lQqZ25hA2JTJCDX_!!6000000007557-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i3/O1CN01uazZru1F3u4FvoDhO_!!6000000000432-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i2/O1CN01zgGUbs1GUIVbUGZb7_!!6000000000625-2-tps-52-52.png","https://gw.alicdn.com/imgextra/i3/O1CN011efJ6d1ou7mPMUsSi_!!6000000005284-2-tps-52-52.png"],o=i("3+UJ");Component({properties:{header:{type:Object,value:{}}},data:{aoi:"",peopleCount:"",itemCount:"",avatars:function(){for(var t,e,i=n,o=n.length;o--;)t=i[e=Math.floor((o+1)*Math.random())],i[e]=i[o],i[o]=t;return i.slice(0,3)}()},observers:{header:function(t){t&&this.setData({aoi:(t.city||"")+(t.area||"")+"闲置群货架",peopleCount:this.generateCount(t.peopleCount)+"群友",itemCount:this.generateCount(t.goodsCount)+"宝贝"})}},lifetimes:{},methods:{onRuleTap:function(){(0,o.WO)(this.properties.header.introduceUrl)},generateCount:function(t){return t?t<1e4?t.toString():(t/1e4).toFixed(1)+"万":"0"}}})}},function(t){t.O(0,[9986,2993],(function(){return"fhta",t(t.s="fhta")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/old-banner/index.js'});require("sub-package-market/pages/group-shelf/components/old-banner/index.js");$gwx3_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_23 || [];
function gz$gwx3_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemAppear'])
Z([3,'onItemTap'])
Z([3,'onUserTap'])
Z([3,'user-info'])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z(z[4])
Z([[7],[3,'tag']])
Z([[2,'!=='],[[6],[[7],[3,'itemDO']],[3,'strPrice']],[1,'价格私聊']])
Z([[2,'!'],[[7],[3,'isExpanded']]])
Z([[2,'==='],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]])
Z([3,'index'])
Z([3,'image'])
Z([[7],[3,'showImageList']])
Z([3,'imageUrl'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showImageList']],[3,'length']],[1,1]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'imageList']],[3,'length']],[[6],[[7],[3,'showImageList']],[3,'length']]],[1,0]]])
Z([[2,'&&'],[[7],[3,'groupName']],[[2,'==='],[[7],[3,'activeFilter']],[1,'all']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_23=true;
var x=['./sub-package-market/pages/group-shelf/components/old-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_23_1()
var oHI=_n('appear')
_rz(z,oHI,'bind:appear',0,e,s,gg)
var xII=_n('view')
_rz(z,xII,'bind:tap',1,e,s,gg)
var oNI=_mz(z,'view',['catch:tap',2,'class',1],[],e,s,gg)
var cOI=_v()
_(oNI,cOI)
var oPI=function(aRI,lQI,tSI,gg){
var bUI=_v()
_(tSI,bUI)
if(_oz(z,7,aRI,lQI,gg)){bUI.wxVkey=1
}
bUI.wxXCkey=1
return tSI
}
cOI.wxXCkey=2
_2z(z,5,oPI,e,s,gg,cOI,'tag','index','tag')
_(xII,oNI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,8,e,s,gg)){oJI.wxVkey=1
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,9,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,10,e,s,gg)){cLI.wxVkey=1
}
else{cLI.wxVkey=2
var oVI=_v()
_(cLI,oVI)
var xWI=function(fYI,oXI,cZI,gg){
var o2I=_v()
_(cZI,o2I)
if(_oz(z,15,fYI,oXI,gg)){o2I.wxVkey=1
}
o2I.wxXCkey=1
return cZI
}
oVI.wxXCkey=2
_2z(z,13,xWI,e,s,gg,oVI,'image','index','imageUrl')
}
var hMI=_v()
_(xII,hMI)
if(_oz(z,16,e,s,gg)){hMI.wxVkey=1
}
oJI.wxXCkey=1
fKI.wxXCkey=1
cLI.wxXCkey=1
hMI.wxXCkey=1
_(oHI,xII)
_(r,oHI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/old-item/index.wxml'] = [$gwx3_XC_23, './sub-package-market/pages/group-shelf/components/old-item/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/old-item/index.wxml'] = $gwx3_XC_23( './sub-package-market/pages/group-shelf/components/old-item/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/old-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/old-item/index.js";define("sub-package-market/pages/group-shelf/components/old-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2344],{"MM9+":function(e,t,i){var r=i("BDsD"),s=i("3+UJ");Component({properties:{item:{type:Object,value:{}},groupId:{type:String,value:""},activeFilter:{type:String,value:""}},data:{isExpanded:!0,imageList:[],showImageList:[],groupName:"",itemDO:{},tagList:[],userInfo:{},postText:"",type:""},observers:{item:function(e){if(e){var t=(0,s.As)(e.itemDO.imageInfos).map((function(t,i){return(0,r.pi)((0,r.pi)({},t),{imageUrl:e.itemDO.imageUrls[i]})}));this.setData({imageList:t,showImageList:t.slice(0,3),itemDO:e.itemDO,groupName:e.groupName,tagList:e.tagList,userInfo:e.userInfo,postText:this.generatePostText(e.itemDO.attributeMap),type:"all"===this.properties.activeFilter?"全部":"本群"})}}},lifetimes:{created:function(){this.hasAppear=!1},ready:function(){this.checkText()}},methods:{onPreviewImage:function(e){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:2,type:this.data.type});var t=(e.currentTarget||{}).dataset.index;wx.previewImage({current:this.data.imageList[t].imageUrl,urls:this.data.imageList.map((function(e){return e.imageUrl}))})},checkText:function(){var e=this;this.createSelectorQuery().select("#desc-text").boundingClientRect((function(t){t&&(t.height>88*s.OB.windowWidth/750?e.setData({isExpanded:!1}):e.setData({isExpanded:!0}))})).exec()},onItemTap:function(){var e;(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:4,type:this.data.type});var t=(null===(e=this.properties.userInfo)||void 0===e?void 0:e.idleUserBaseDO)||{},i=t.fullAvatar,a=t.snsNick,o=this.properties.itemDO,n=o.strPrice,d={nickname:a,sellerAvatar:i,userId:o.userId,area:""};(0,s.BO)({itemId:this.properties.itemDO.itemId,optimizeUrl:this.properties.itemDO.imageUrls[0],item:(0,r.pi)((0,r.pi)((0,r.pi)({},this.properties.itemDO),d),{originPrice:(0,s.T4)(n)}),images:(0,s.As)(this.properties.itemDO.imageInfos)}),(0,s.WO)("/pages/item-detail/index?id="+this.data.itemDO.itemId+"&formScene=groupShelf&groupId="+this.properties.groupId)},onUserTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:0,type:this.data.type}),(0,s.WO)("/pages/personal/index?userId="+this.data.userInfo.userId)},onMessageTap:function(){if((0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:1,type:this.data.type}),s.EA.$getUserId()===this.data.userInfo.userId)(0,s.CF)("不能和自己聊天哦～",!0,!1);else{if(!s.EA.$checkUserLogin()){var e=this.properties.item,t={itemDO:{soldPrice:e.itemDO.strPrice,transportFee:(e.itemDO.posePrice/100).toFixed(2),itemId:e.itemDO.itemId,imageInfos:e.itemDO.imageUrls.map((function(e){return{url:e}}))},sellerDO:{nick:e.userInfo.idleUserBaseDO.snsNick,sellerId:e.userInfo.userId}};(0,s.RD)(s.rT,t)}(0,s.uv)(this.properties.item.itemDO.itemId,this.properties.item.userInfo.userId,!0)}},generatePostText:function(e){return"true"===e.onlyTakeSelf?"可自提":"1"===e.freeShipping?"包邮":"1"===e.deliverToStore?"到店发货":"true"===e.item_need_freight?"智能运费":"1"===e.supportFreight?"支持邮寄":"无需邮寄"},onItemAppear:function(){this.hasAppear||((0,s.Ko)("/idleFishWechatMiniProgram.group-shelf.ProductcardExp",{itemId:this.data.itemDO.itemId,type:this.data.type}),this.hasAppear=!0)},onGroupTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.ProductcardClk",{itemId:this.data.itemDO.itemId,state:3,type:this.data.type})}}})}},function(e){e.O(0,[9986,2993],(function(){return"MM9+",e(e.s="MM9+")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/old-item/index.js'});require("sub-package-market/pages/group-shelf/components/old-item/index.js");$gwx3_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_24 || [];
function gz$gwx3_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[2,'!'],[[7],[3,'isBannerLoading']]]],[[2,'!'],[[7],[3,'isError']]]])
Z([[7],[3,'showLoginGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_24=true;
var x=['./sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_24_1()
var o4I=_v()
_(r,o4I)
if(_oz(z,0,e,s,gg)){o4I.wxVkey=1
}
var l5I=_v()
_(r,l5I)
if(_oz(z,1,e,s,gg)){l5I.wxVkey=1
}
o4I.wxXCkey=1
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'] = [$gwx3_XC_24, './sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/old-main-button/index.wxml'] = $gwx3_XC_24( './sub-package-market/pages/group-shelf/components/old-main-button/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/old-main-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/old-main-button/index.js";define("sub-package-market/pages/group-shelf/components/old-main-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6413],{Rn43:function(t,e,i){var n=i("3+UJ"),o=i("rjXF");Component({properties:{mainButtonType:{type:String,value:""}},data:{showLoginGuide:!1,mainButtonText:"分享我的宝贝到群货架"},observers:{mainButtonType:function(t){t===o._.UNLOGIN?this.setData({mainButtonText:"登录后可分享闲置到群聊"}):t===o._.NOT_IN_GROUP?this.setData({mainButtonText:"加入附近闲置群"}):this.setData({mainButtonText:"分享我的宝贝到群货架"})}},lifetimes:{attached:function(){this.checkLoginStorage()},ready:function(){this.properties.mainButtonType===o._.UNLOGIN?(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:0}):this.properties.mainButtonType===o._.SHARE?(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:1}):(0,n.Ko)("/idleFishWechatMiniProgram.group-shelf.LevitationExt",{state:2})}},methods:{checkLoginStorage:function(){var t=this;this.properties.mainButtonType===o._.UNLOGIN&&n.tO.get(n.FQ).then((function(e){if(e)(i=Date.now())-e>=864e5&&(n.tO.set(n.FQ,i),t.setData({showLoginGuide:!0}),t.delayDisappearGuide());else{var i=Date.now();n.tO.set(n.FQ,i),t.setData({showLoginGuide:!0}),t.delayDisappearGuide()}}))},onMainButtonTap:function(){this.properties.mainButtonType===o._.UNLOGIN&&this.data.showLoginGuide&&this.setData({showLoginGuide:!1}),this.triggerEvent("onMainButtonTap",this.properties.mainButtonType)},delayDisappearGuide:function(){var t=this;setTimeout((function(){t.setData({showLoginGuide:!1})}),4500)}}})}},function(t){t.O(0,[9986,2993,7714],(function(){return"Rn43",t(t.s="Rn43")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/old-main-button/index.js'});require("sub-package-market/pages/group-shelf/components/old-main-button/index.js");$gwx3_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_25 || [];
function gz$gwx3_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseAoiDrawer'])
Z([3,'select-drawer'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_25=true;
var x=['./sub-package-market/pages/group-shelf/components/select-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_25_1()
var t7I=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var e8I=_n('appear')
_(t7I,e8I)
_(r,t7I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/select-list/index.wxml'] = [$gwx3_XC_25, './sub-package-market/pages/group-shelf/components/select-list/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/select-list/index.wxml'] = $gwx3_XC_25( './sub-package-market/pages/group-shelf/components/select-list/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/select-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/select-list/index.js";define("sub-package-market/pages/group-shelf/components/select-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[7896],{N4QT:function(){Component({properties:{groupList:{type:Array,value:[]},visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(o){this.setData({show:o})}},methods:{onChooseGroup:function(o){this.triggerEvent("onGroupChange",o.currentTarget.dataset)},onClose:function(){this.setData({show:!1})}}})}},function(o){o(o.s="N4QT")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/select-list/index.js'});require("sub-package-market/pages/group-shelf/components/select-list/index.js");$gwx3_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_26 || [];
function gz$gwx3_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'sub-drawer'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_26=true;
var x=['./sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_26_1()
var o0I=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var xAJ=_n('appear')
_(o0I,xAJ)
_(r,o0I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'] = [$gwx3_XC_26, './sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml'] = $gwx3_XC_26( './sub-package-market/pages/group-shelf/components/subscribe-drawer/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/components/subscribe-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js";define("sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[6187],{"57ke":function(t,e,i){var s=i("3+UJ"),o=i("m7Ni");Component({properties:{visible:{type:Boolean,value:!1},isFriend:{type:Boolean,value:!1}},data:{show:!1,renderText:{title:"",subTitle:"",buttonText:""}},observers:{visible:function(t){this.setData({show:t})},isFriend:function(t){t?this.setData({renderText:{title:"是否订阅群货架",subTitle:"每天11点为你推送群内上新宝贝",buttonText:"确认订阅"}}):this.setData({renderText:{title:"添加服务官才能订阅群货架哦",subTitle:"每天11点为你推送群内上新宝贝",buttonText:"添加服务官"}})}},methods:{onSubButtonTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.subscribe_status_clk",{status:this.properties.isFriend?0:1}),"添加服务官"===this.data.renderText.buttonText&&(0,s.hD)(o.JV.addServiceOfficer),this.triggerEvent("onSubButtonTap")},onClose:function(){(0,s.ki)("/idleFishWechatMiniProgram.group-shelf.subscribe_status_clk",{status:2}),this.setData({show:!1})}}})}},function(t){t.O(0,[9986,2993],(function(){return"57ke",t(t.s="57ke")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js'});require("sub-package-market/pages/group-shelf/components/subscribe-drawer/index.js");$gwx3_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_27 || [];
function gz$gwx3_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isNewGroupShelf']])
Z([3,'page-group-shelf'])
Z([[2,'?:'],[[7],[3,'showNavBar']],[1,'#fff'],[1,'transparent']])
Z([3,'onBack'])
Z([1,false])
Z([1,true])
Z(z[5])
Z([3,'group-shelf'])
Z([[6],[[7],[3,'header']],[3,'city']])
Z([[2,'||'],[[7],[3,'isFeedsLoading']],[[7],[3,'isBannerLoading']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[2,'!'],[[7],[3,'isBannerLoading']]]],[[7],[3,'isError']]])
Z([3,'onRefresh'])
Z([3,'onScroll'])
Z([3,'scroll-container'])
Z(z[5])
Z([[7],[3,'isRefresh']])
Z([3,'true'])
Z([3,'onSelectTap'])
Z([[7],[3,'header']])
Z([[2,'!'],[[7],[3,'inAllGroup']]])
Z([[7],[3,'inAllGroup']])
Z([3,'onTipAppear'])
Z([[7],[3,'groupCodeId']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'itemList']])
Z([3,'itemId'])
Z([3,'item-container'])
Z([3,'itemAppear'])
Z([[7],[3,'groupId']])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'itemTopIndex']]])
Z([3,'loadMoreAppearHandler'])
Z([[7],[3,'isShowWantBuy']])
Z([3,'wantbuy-icon-container'])
Z([3,'toBuyerSquare'])
Z([3,'wantbuy-icon'])
Z([3,'160'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01Vf62yH1fF3lAwSfFL_!!6000000003976-2-tps-264-252.png'])
Z([3,'144'])
Z([3,'closeWantBuy'])
Z([3,'close-icon'])
Z(z[38])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01eIt4ce20ToRnEQZit_!!6000000006851-2-tps-57-57.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFeedsLoading']]],[[2,'!'],[[7],[3,'isBannerLoading']]]],[[2,'!'],[[7],[3,'isError']]]])
Z([3,'onMainButtonTap'])
Z([[7],[3,'inGroup']])
Z([[7],[3,'mainButtonType']])
Z([3,'handleLogin'])
Z([[7],[3,'showGetItemsDrawer']])
Z([3,'handleRedirect'])
Z([3,'宝贝已同步至群货架，退群后宝贝会自动下架哦~'])
Z(z[4])
Z(z[7])
Z([[7],[3,'isShowLogin']])
Z([3,'onGroupChange'])
Z([[7],[3,'groupList']])
Z([[7],[3,'showSelectDrawer']])
Z([3,'onSubButtonTap'])
Z([[7],[3,'isFriend']])
Z([[7],[3,'showSubscribeDrawer']])
Z([3,'onCloseAoiDrawer'])
Z([3,'drawer'])
Z([[7],[3,'showAoiDrawer']])
Z([3,'onAoiDrawerAppear'])
Z(z[1])
Z([3,'#FFFFFF'])
Z(z[3])
Z(z[5])
Z(z[5])
Z(z[7])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[13])
Z(z[5])
Z(z[15])
Z(z[16])
Z(z[18])
Z([[7],[3,'activeFilter']])
Z([[2,'||'],[[6],[[7],[3,'header']],[3,'area']],[1,'']])
Z([3,'onFilterChange'])
Z([[2,'||'],[[6],[[7],[3,'header']],[3,'currentGroupName']],[1,'']])
Z(z[23])
Z(z[24])
Z([[2,'?:'],[[2,'==='],[[7],[3,'activeFilter']],[1,'only']],[[7],[3,'onlyItemList']],[[7],[3,'allItemList']]])
Z(z[26])
Z(z[80])
Z(z[29])
Z(z[30])
Z(z[32])
Z(z[45])
Z(z[46])
Z(z[48])
Z(z[62])
Z(z[63])
Z(z[64])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_27=true;
var x=['./sub-package-market/pages/group-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_27_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
var cDJ=_n('view')
_rz(z,cDJ,'class',1,e,s,gg)
var oHJ=_mz(z,'navbar',['backgroundColor',2,'bind:onBack',1,'hasPlaceholder',2,'haveHandleBackAction',3,'showBackIcon',4,'slotName',5],[],e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,8,e,s,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
_(cDJ,oHJ)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,9,e,s,gg)){hEJ.wxVkey=1
var aJJ=_n('loading')
_(hEJ,aJJ)
}
else if(_oz(z,10,e,s,gg)){hEJ.wxVkey=2
}
else{hEJ.wxVkey=3
var tKJ=_mz(z,'scroll-view',['bindrefresherrefresh',11,'bindscroll',1,'class',2,'refresherEnabled',3,'refresherTriggered',4,'scrollY',5],[],e,s,gg)
var eLJ=_n('view')
var xOJ=_mz(z,'banner',['bind:onSelectTap',17,'header',1],[],e,s,gg)
_(eLJ,xOJ)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,19,e,s,gg)){bMJ.wxVkey=1
}
var oNJ=_v()
_(eLJ,oNJ)
if(_oz(z,20,e,s,gg)){oNJ.wxVkey=1
var oPJ=_n('appear')
_rz(z,oPJ,'bind:appear',21,e,s,gg)
_(oNJ,oPJ)
}
var fQJ=_n('luxury-group-shelf-banner')
_rz(z,fQJ,'groupCodeId',22,e,s,gg)
_(eLJ,fQJ)
var cRJ=_v()
_(eLJ,cRJ)
var hSJ=function(cUJ,oTJ,oVJ,gg){
var aXJ=_n('view')
_rz(z,aXJ,'class',27,cUJ,oTJ,gg)
var eZJ=_mz(z,'item',['bind:itemAppear',28,'groupId',1,'item',2],[],cUJ,oTJ,gg)
_(aXJ,eZJ)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,31,cUJ,oTJ,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
_(oVJ,aXJ)
return oVJ
}
cRJ.wxXCkey=4
_2z(z,25,hSJ,e,s,gg,cRJ,'item','index','itemId')
var b1J=_n('appear')
_rz(z,b1J,'bind:appear',32,e,s,gg)
_(eLJ,b1J)
bMJ.wxXCkey=1
oNJ.wxXCkey=1
oNJ.wxXCkey=3
_(tKJ,eLJ)
_(hEJ,tKJ)
}
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,33,e,s,gg)){oFJ.wxVkey=1
var o2J=_n('view')
_rz(z,o2J,'class',34,e,s,gg)
var x3J=_mz(z,'fish-image',['catch:tap',35,'class',1,'height',2,'mode',3,'src',4,'width',5],[],e,s,gg)
_(o2J,x3J)
var o4J=_mz(z,'fish-image',['catch:tap',41,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o2J,o4J)
_(oFJ,o2J)
}
var cGJ=_v()
_(cDJ,cGJ)
if(_oz(z,45,e,s,gg)){cGJ.wxVkey=1
var f5J=_mz(z,'main-button',['bind:onMainButtonTap',46,'inGroup',1,'mainButtonType',2],[],e,s,gg)
_(cGJ,f5J)
}
var c6J=_mz(z,'get-items-drawer',['bind:login',49,'visible',1],[],e,s,gg)
_(cDJ,c6J)
var h7J=_mz(z,'half-screen-login',['bind:loginSuccess',51,'customSuccessToast',1,'isNeedRefresh',2,'loginSource',3,'showLogin',4],[],e,s,gg)
_(cDJ,h7J)
var o8J=_mz(z,'select-list',['bind:onGroupChange',56,'groupList',1,'visible',2],[],e,s,gg)
_(cDJ,o8J)
var c9J=_mz(z,'subscribe-drawer',['bind:onSubButtonTap',59,'isFriend',1,'visible',2],[],e,s,gg)
_(cDJ,c9J)
var o0J=_n('guide')
_(cDJ,o0J)
var lAK=_mz(z,'drawer',['bind:hideDrawer',62,'class',1,'visible',2],[],e,s,gg)
var aBK=_n('appear')
_rz(z,aBK,'bind:appear',65,e,s,gg)
_(lAK,aBK)
_(cDJ,lAK)
hEJ.wxXCkey=1
hEJ.wxXCkey=3
hEJ.wxXCkey=3
oFJ.wxXCkey=1
oFJ.wxXCkey=3
cGJ.wxXCkey=1
cGJ.wxXCkey=3
_(fCJ,cDJ)
}
else{fCJ.wxVkey=2
var tCK=_n('view')
_rz(z,tCK,'class',66,e,s,gg)
var oFK=_mz(z,'navbar',['backgroundColor',67,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
_(tCK,oFK)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,72,e,s,gg)){eDK.wxVkey=1
var xGK=_n('loading')
_(eDK,xGK)
}
else if(_oz(z,73,e,s,gg)){eDK.wxVkey=2
}
else{eDK.wxVkey=3
var oHK=_mz(z,'scroll-view',['bindrefresherrefresh',74,'class',1,'refresherEnabled',2,'refresherTriggered',3,'scrollY',4],[],e,s,gg)
var fIK=_n('view')
var cJK=_n('old-banner')
_rz(z,cJK,'header',79,e,s,gg)
_(fIK,cJK)
var hKK=_mz(z,'filter',['activeFilter',80,'area',1,'bind:changeFilter',2,'currentGroupName',3],[],e,s,gg)
_(fIK,hKK)
var oLK=_v()
_(fIK,oLK)
var cMK=function(lOK,oNK,aPK,gg){
var eRK=_mz(z,'old-item',['activeFilter',88,'groupId',1,'item',2],[],lOK,oNK,gg)
_(aPK,eRK)
return aPK
}
oLK.wxXCkey=4
_2z(z,86,cMK,e,s,gg,oLK,'item','index','itemId')
var bSK=_n('appear')
_rz(z,bSK,'bind:appear',91,e,s,gg)
_(fIK,bSK)
_(oHK,fIK)
_(eDK,oHK)
}
var bEK=_v()
_(tCK,bEK)
if(_oz(z,92,e,s,gg)){bEK.wxVkey=1
var oTK=_mz(z,'old-main-button',['bind:onMainButtonTap',93,'mainButtonType',1],[],e,s,gg)
_(bEK,oTK)
}
var xUK=_n('guide')
_(tCK,xUK)
var oVK=_mz(z,'drawer',['bind:hideDrawer',95,'class',1,'visible',2],[],e,s,gg)
var fWK=_n('appear')
_rz(z,fWK,'bind:appear',98,e,s,gg)
_(oVK,fWK)
_(tCK,oVK)
eDK.wxXCkey=1
eDK.wxXCkey=3
eDK.wxXCkey=3
bEK.wxXCkey=1
bEK.wxXCkey=3
_(fCJ,tCK)
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
fCJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/group-shelf/index.wxml'] = [$gwx3_XC_27, './sub-package-market/pages/group-shelf/index.wxml'];else __wxAppCode__['sub-package-market/pages/group-shelf/index.wxml'] = $gwx3_XC_27( './sub-package-market/pages/group-shelf/index.wxml' );
	;__wxRoute = "sub-package-market/pages/group-shelf/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-market/pages/group-shelf/index.js";define("sub-package-market/pages/group-shelf/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5982],{SaQH:function(t,a,e){var i=e("BDsD"),o=e("dFJ9"),s=e("xcDa"),n=e.n(s),r=e("3+UJ"),d=e("rjXF"),u=e("m7Ni");Page({groupNoType:"2",openId:"",unionId:"",itemList:"",paramsMap:"",tabType:"only",topFourItems:[],isSpread:!1,formScene:"",data:{header:{},itemList:[],page:1,pageSize:10,totalCount:0,mainButtonType:d._.SHARE,activeFilter:"only",onlyItemList:[],allItemList:[],isOnlyFeedsLoading:!0,isAllFeedsLoading:!0,onlyPage:1,onlyPageSize:10,onlyPageTotalCount:0,allPage:1,allPageSize:10,allPageTotalCount:0,showAoiDrawer:!1,groupQrCode:"",isFeedsLoading:!0,isBannerLoading:!0,isMoreLoading:!0,isError:!1,isRefresh:!1,isShowLogin:!1,groupId:"",showNavBar:!1,isSubGroup:!1,showSelectDrawer:!1,showSubscribeDrawer:!1,showGetItemsDrawer:!1,isAbundantSupply:!1,itemTopIndex:-1,isFriend:!1,groupList:[],currentGroupName:"",pushId:"",inGroup:!1,isNewGroupShelf:!0,inAllGroup:!1,isShowWantBuy:!1,groupCodeId:""},onLoad:function(t){var a=this,e=t.groupId,i=t.groupNoType,o=t.itemList,s=t.paramsMap,n=t.tabType,u=t.isSpread,p=t.isAbundantSupply,l=t.carryAbundantSupply,h=void 0!==l&&l,g=t.formScene;this.setData({groupId:e||"",isAbundantSupply:(0,r.oA)(p)}),this.groupNoType=i||"2",this.itemList=o||"",this.paramsMap=s||"",this.tabType=n||"all",this.isSpread=(0,r.oA)(u),this.formScene=g,r.EA.$checkUserLogin()||(this.setData({mainButtonType:(0,r.oA)(p)?d._.UNLOGIN_IS_ABUNDANT_SUPPLY:d._.UNLOGIN}),(0,r.oA)(p)&&this.setData({showGetItemsDrawer:!0})),r.EA.$getWxOpenIdInfo().then((function(t){a.openId=t.openId||"",a.unionId=t.unionId||"",a.getBannerData(Boolean(h))}))},onShow:function(){var t=r.EA.$checkUserLogin();this.data.mainButtonType===d._.UNLOGIN&&t&&(0,r.Ol)(this)},onMainButtonTap:function(t){this.data.isNewGroupShelf?"login"===t.detail?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:0}),this.setData({isShowLogin:!0})):"abundantApply"===t.detail?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.levitate_clk"),this.setData({showGetItemsDrawer:!0})):"sub"===t.detail?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.subscribe_clk"),this.setData({showSubscribeDrawer:!0})):"notInGroup"===t.detail?(wx.redirectTo({url:"/sub-package-market/pages/group-shelf/index"}),(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:3})):"aoi"===t.detail?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:2}),this.setData({showAoiDrawer:!0})):(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:2}):t.detail===d._.UNLOGIN?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:0}),this.setData({isShowLogin:!0})):t.detail===d._.SHARE?((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:1}),(0,r.WO)("/sub-package-seller/pages/my-publish/index")):((0,r.ki)("/idleFishWechatMiniProgram.group-shelf.LevitationClk",{state:2}),this.setData({showAoiDrawer:!0}))},onBack:function(){getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},loadMoreAppearHandler:function(){var t=this;this.data.isNewGroupShelf?this.data.page*this.data.pageSize>=this.data.totalCount?this.setData({isMoreLoading:!1}):this.setData({page:this.data.page+1},(function(){t.getFeeds(!1)})):"only"===this.data.activeFilter?this.data.onlyPage*this.data.onlyPageSize>=this.data.onlyPageTotalCount?this.setData({isOnlyFeedsLoading:!1}):this.setData({onlyPage:this.data.onlyPage+1},(function(){t.getOnlyFeeds(!1)})):this.data.allPage*this.data.allPageSize>=this.data.allPageTotalCount?this.setData({isAllFeedsLoading:!1}):this.setData({allPage:this.data.allPage+1},(function(){t.getAllFeeds(!1)}))},onRefresh:function(){var t=this;this.data.isNewGroupShelf?this.setData({page:1,pageSize:10,totalCount:0},(function(){t.getFeeds(!0)})):"only"===this.data.activeFilter?this.setData({onlyPage:1,onlyPageSize:10,onlyPageTotalCount:0},(function(){t.getOnlyFeeds(!0)})):this.setData({allPage:1,allPageSize:10,allPageTotalCount:0},(function(){t.getAllFeeds(!0)}))},onShareAppMessage:function(){var t=this,a=Object.fromEntries(["16","27","14","30","17","33","15","36"].map((function(a,e){return[a,{attrs:{value:e%2==0?t.topFourItems[Math.floor(e/2)].itemDO.imageUrls[0]:"¥"+t.topFourItems[Math.floor(e/2)].itemDO.strPrice}}]}))),e="https://ilce.alicdn.com/minolta/482112/1/"+n()(JSON.stringify(a)+"b3df77e8-38cc-44ef-81f1-bb6c9d4fd3c6")+".png?content="+JSON.stringify(a)+"&channel=324";return{title:"闲置宝贝捡漏，不容错过！",path:"/sub-package-market/pages/group-shelf/index?groupId="+this.data.groupId+"&groupNoType="+this.groupNoType+"&paramsMap="+this.paramsMap+"&itemList="+this.itemList+"&tabType="+this.tabType,imageUrl:e}},onScroll:function(t){t.detail.scrollTop>120?this.setData({showNavBar:!0}):this.setData({showNavBar:!1})},toMyPublish:function(){(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.guide_clk"),(0,r.WO)("/sub-package-seller/pages/my-publish/index?showGuide=true&groupName="+this.data.currentGroupName)},handleRedirect:function(){var t=(0,o.N)({url:"/sub-package-market/pages/group-shelf/index",query:{groupId:this.data.groupId,groupNoType:this.groupNoType,tabType:this.tabType,itemList:this.itemList,isAbundantSupply:this.data.isAbundantSupply,carryAbundantSupply:this.data.isAbundantSupply}});(0,r.WO)(t,{redirect:!0})},onSelectTap:function(){this.setData({showSelectDrawer:!0})},handleLogin:function(){this.setData({isShowLogin:!0})},getBannerData:function(t){var a=this;void 0===t&&(t=!1),(0,r.Up)({api:"mtop.taobao.idle.wx.group.render",v:"1.0",data:{openId:this.openId,unionId:this.unionId,groupNo:this.data.groupId,groupNoType:this.groupNoType,paramsMap:this.paramsMap}}).then((function(e){e.data.isNewGroupShelf?a.setData({groupCodeId:e.data.groupCodeId,header:e.data,groupList:e.data.groupList,currentGroupName:e.data.currentGroupName,isBannerLoading:!1,isFriend:e.data.isFriend,pushId:e.data.pushId,inGroup:e.data.inGroup,mainButtonType:a.generateMainButtonType(e.data.isSubGroup,e.data.inGroup,e.data.inAllGroup),isNewGroupShelf:!0,inAllGroup:e.data.inAllGroup,groupQrCode:e.data.groupQrCode||"",isShowWantBuy:!!e.data.isShowWantBuy},(function(){a.data.mainButtonType!==d._.NOT_IN_GROUP&&a.data.mainButtonType!==d._.NOT_IN_ALL_GROUP||!a.isSpread||a.setData({showAoiDrawer:!0}),a.getFeeds(!1,t)})):a.setData({isBannerLoading:!1,isNewGroupShelf:!1},(function(){a.getOldShelfData()}))})).catch((function(t){a.setData({isBannerLoading:!1,isError:!0,isRefresh:!1})}))},getFeeds:function(t,a){var e=this;void 0===a&&(a=!1),(0,r.Up)({api:"mtop.taobao.idle.wx.group.shelf.feeds",v:"2.0",data:{groupNo:this.data.groupId,groupNoType:this.groupNoType,isRefresh:!!a||t,itemList:t?null:decodeURIComponent(this.itemList),pageNo:this.data.page,pageSize:this.data.pageSize,paramsMap:this.paramsMap,openId:this.openId,unionId:this.unionId,isAbundantSupply:a}}).then((function(o){if(0!==o.data.data.length)if(t)e.setData({itemList:o.data.data,totalCount:o.data.totalCount>0?o.data.totalCount:e.data.totalCount,isFeedsLoading:!1,isRefresh:!1}),e.topFourItems=o.data.data.slice(0,4);else{if(a){var s=o.data.data.findLastIndex((function(t){return!0===t.topItem}));e.setData({itemTopIndex:s})}e.setData({itemList:(0,i.ev)((0,i.ev)([],e.data.itemList,!0),o.data.data,!0),totalCount:o.data.totalCount>0?o.data.totalCount:e.data.totalCount,isFeedsLoading:!1}),0===e.topFourItems.length&&(e.topFourItems=o.data.data.slice(0,4))}else e.setData({isFeedsLoading:!1,isRefresh:!1})})).catch((function(t){e.setData({isFeedsLoading:!1,isError:!0,isRefresh:!1})}))},onGroupChange:function(t){var a=this;this.setData({groupId:t.detail.id,isFeedsLoading:!0,isBannerLoading:!0,showSelectDrawer:!1},(function(){a.getBannerData(),a.getFeeds(!0)}))},onSubButtonTap:function(){var t=this;this.data.isFriend?(0,r.Up)({api:"mtop.taobao.idle.wx.sub.new",v:"1.0",data:{groupNo:this.data.groupId,groupNoType:this.groupNoType,openId:this.openId,unionId:this.unionId}}).then((function(a){t.setData({showSubscribeDrawer:!1,mainButtonType:d._.SHARE}),(0,r.CF)("订阅成功",!0,!1)})).catch((function(t){(0,r.CF)("订阅失败，请稍后重试",!0,!1)})):(0,r.WO)("/sub-package-market/pages/aoi/index?pushId="+this.data.pushId)},onTipAppear:function(){(0,r.Ko)("/idleFishWechatMiniProgram.group-shelf.guide_exp")},generateMainButtonType:function(t,a,e){return this.data.mainButtonType===d._.UNLOGIN?d._.UNLOGIN:this.data.mainButtonType===d._.UNLOGIN_IS_ABUNDANT_SUPPLY?d._.UNLOGIN_IS_ABUNDANT_SUPPLY:e?a?t?d._.SHARE:d._.UNSUB:d._.NOT_IN_GROUP:d._.NOT_IN_ALL_GROUP},getOldShelfData:function(){this.getHeader(),"all"===this.tabType?(this.setData({activeFilter:"all"}),this.getAllFeeds(!1),this.getOnlyFeeds(!1)):(this.setData({activeFilter:"only"}),this.getAllFeeds(!1),this.getOnlyFeeds(!1))},getHeader:function(){var t=this;(0,r.Up)({api:"mtop.taobao.idle.wx.group.shelf.header",v:"1.0",data:{openId:this.openId,unionId:this.unionId,groupNo:this.data.groupId,groupNoType:this.groupNoType,paramsMap:this.paramsMap}}).then((function(a){a.data.inGroup?t.setData({header:(0,i.pi)({},a.data),mainButtonType:t.data.mainButtonType===d._.UNLOGIN?d._.UNLOGIN:d._.SHARE,isBannerLoading:!1}):t.setData({header:(0,i.pi)({},a.data),mainButtonType:t.data.mainButtonType===d._.UNLOGIN?d._.UNLOGIN:d._.NOT_IN_GROUP,groupQrCode:a.data.groupQrCode,isBannerLoading:!1})})).catch((function(a){t.setData({isBannerLoading:!1,isError:!0})}))},getOnlyFeeds:function(t){var a=this;(0,r.Up)({api:"mtop.taobao.idle.wx.group.shelf.currentShelf",v:"1.0",data:{groupNo:this.data.groupId,groupNoType:this.groupNoType,isRefresh:t,itemList:t||"only"!==this.tabType||1!==this.data.onlyPage?null:decodeURIComponent(this.itemList),pageNo:this.data.onlyPage,pageSize:this.data.onlyPageSize,paramsMap:this.paramsMap}}).then((function(e){0!==e.data.data.length?t?a.setData({onlyItemList:e.data.data,onlyPageTotalCount:e.data.totalCount>0?e.data.totalCount:a.data.onlyPageTotalCount,isFeedsLoading:!1,isRefresh:!1}):a.setData({onlyItemList:(0,i.ev)((0,i.ev)([],a.data.onlyItemList,!0),e.data.data,!0),onlyPageTotalCount:e.data.totalCount>0?e.data.totalCount:a.data.onlyPageTotalCount,isFeedsLoading:!1}):a.setData({isFeedsLoading:!1,isOnlyFeedsLoading:!1,isRefresh:!1})})).catch((function(t){a.setData({isFeedsLoading:!1,isError:!0,isRefresh:!1})}))},getAllFeeds:function(t){var a=this;(0,r.Up)({api:"mtop.taobao.idle.wx.group.shelf.regionShelf",v:"1.0",data:{groupNo:this.data.groupId,groupNoType:this.groupNoType,pageNo:this.data.allPage,pageSize:this.data.allPageSize,isRefresh:t,itemList:t||"all"!==this.tabType||1!==this.data.allPage?null:decodeURIComponent(this.itemList),paramsMap:this.paramsMap}}).then((function(e){0!==e.data.data.length?t?a.setData({allItemList:e.data.data,allPageTotalCount:e.data.totalCount?e.data.totalCount:a.data.allPageTotalCount,isRefresh:!1,isFeedsLoading:!1}):a.setData({allItemList:(0,i.ev)((0,i.ev)([],a.data.allItemList,!0),e.data.data,!0),allPageTotalCount:e.data.totalCount?e.data.totalCount:a.data.allPageTotalCount,isFeedsLoading:!1}):a.setData({isAllFeedsLoading:!1,isFeedsLoading:!1,isRefresh:!1})})).catch((function(t){a.setData({isFeedsLoading:!1,isError:!0,isRefresh:!1})}))},onFilterChange:function(t){(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.selectClk",{type:"only"===t.detail?1:0}),this.setData({activeFilter:t.detail})},onFilterAppear:function(){(0,r.Ko)("/idleFishWechatMiniProgram.group-shelf.selectExt")},onCloseAoiDrawer:function(){this.setData({showAoiDrawer:!1}),(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.groupchatClk",{state:0})},onAoiDrawerAppear:function(){(0,r.Ko)("/idleFishWechatMiniProgram.group-shelf.groupchatExp")},onAoiLongPress:function(){(0,r.hD)(u.JV.enterGroupClick),(0,r.ki)("/idleFishWechatMiniProgram.group-shelf.groupchatClk",{state:1}),"sameCity"===this.formScene&&(0,r.Up)({api:"mtop.taobao.idle.wx.event.track",v:"1.0",data:{unionId:this.unionId,openId:this.openId,event:"join_group",channel:"GROUP_SAME_CITY"}})},closeWantBuy:function(){this.setData({isShowWantBuy:!1})},toBuyerSquare:function(){(0,r.WO)("/sub-package-market/pages/buyer-square/index?chatId="+this.data.groupId)},itemAppear:function(t){var a,e,i;(null===(a=this.topFourItems)||void 0===a?void 0:a.some((function(a){return a.itemDO.itemId===t.detail.itemDO.itemId})))||(null===(e=this.topFourItems)||void 0===e||e.shift(),null===(i=this.topFourItems)||void 0===i||i.push(t.detail))}})}},function(t){t.O(0,[9986,2993,7714,9080],(function(){return"SaQH",t(t.s="SaQH")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-market/pages/group-shelf/index.js'});require("sub-package-market/pages/group-shelf/index.js");