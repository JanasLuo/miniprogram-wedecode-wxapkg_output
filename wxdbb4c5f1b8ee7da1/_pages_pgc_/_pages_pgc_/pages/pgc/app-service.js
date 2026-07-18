var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/pgc/index.json'] = {"navigationBarTitleText":"视频详情","usingComponents":{"exception":"../../components/exception/index","loading":"../../components/loading/index","movie-card":"../movie/components/movieCard/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/pgc/index.wxml"]=["./footer.wxml","./pages/pgc/_news.wxml","./pages/pgc/_stardynamics.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
function gz$gwx35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_1)return __WXML_GLOBAL__.ops_cached.$gwx35_1
__WXML_GLOBAL__.ops_cached.$gwx35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'news'])
Z([3,'onRedirect'])
Z([3,'container scroll-view-stats'])
Z([a,[3,'/pages/pgc/index?from\x3dpgc\x26videoId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_d77l0ai1_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[8],'video_id',[[7],[3,'id']]]]])
Z([3,'b_movie_d77l0ai1_mv'])
Z([[7],[3,'user']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_1);return __WXML_GLOBAL__.ops_cached.$gwx35_1
}
function gz$gwx35_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_2)return __WXML_GLOBAL__.ops_cached.$gwx35_2
__WXML_GLOBAL__.ops_cached.$gwx35_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stardynamics'])
Z([[7],[3,'starDynamics']])
Z([[7],[3,'simpleStar']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_2);return __WXML_GLOBAL__.ops_cached.$gwx35_2
}
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/pgc/_news.wxml','./pages/pgc/_stardynamics.wxml'];d_[x[0]]={}
d_[x[0]]["news"]=function(e,s,r,gg){
var z=gz$gwx35_1()
var b=x[0]+':news'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_news.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx35_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["stardynamics"]=function(e,s,r,gg){
var z=gz$gwx35_2()
var b=x[1]+':stardynamics'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_stardynamics.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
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
var m1=function(e,s,r,gg){
var z=gz$gwx35_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_news.wxml'] = [$gwx35, './pages/pgc/_news.wxml'];else __wxAppCode__['pages/pgc/_news.wxml'] = $gwx35( './pages/pgc/_news.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_stardynamics.wxml'] = [$gwx35, './pages/pgc/_stardynamics.wxml'];else __wxAppCode__['pages/pgc/_stardynamics.wxml'] = $gwx35( './pages/pgc/_stardynamics.wxml' );
	$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[2,'!=='],[[6],[[7],[3,'exception']],[3,'type']],[1,0]])
Z([[6],[[7],[3,'video']],[3,'url']])
Z([3,'pageScroll'])
Z([1,false])
Z([3,'page'])
Z([1,true])
Z(z[7])
Z([3,'video-content'])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'videoInfo']],[3,'fixedHeight']],[3,'rpx']])
Z([a,[3,'video-info '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'userModel']],[3,'avatarUrl']],[[6],[[7],[3,'userModel']],[3,'nickName']]],[1,''],[1,'no-user']]])
Z([[2,'&&'],[[7],[3,'userModel']],[[6],[[7],[3,'userModel']],[3,'nickName']]])
Z([[2,'==='],[[6],[[7],[3,'userModel']],[3,'vipType']],[1,4]])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'external-card-movie'])
Z(z[16])
Z([3,'pgc-list'])
Z([3,'pgcitem'])
Z([[7],[3,'pgcList']])
Z([3,'key'])
Z([[9],[[10],[[7],[3,'pgcitem']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'news'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'totalPgcNum']],[1,5]],[[2,'==='],[[6],[[7],[3,'pgcList']],[3,'length']],[1,5]]])
Z([[2,'!'],[[7],[3,'totalPgcNum']]])
Z([[9],[[9],[[9],[[10],[[7],[3,'starDynamicsData']]],[[8],'starDynamics',[[7],[3,'starDynamics']]]],[[8],'ranNum',[[7],[3,'ranNum']]]],[[8],'simpleStar',[[7],[3,'simpleStar']]]])
Z([3,'stardynamics'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./pages/pgc/index.wxml','_news.wxml','_stardynamics.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var oD=e_[x[0]].i
var fE=e_[x[0]].j
_ai(oD,x[1],e_,x[0],1,1)
_ai(oD,x[2],e_,x[0],1,27)
var oH=_n('loading')
_rz(z,oH,'visible',0,e,s,gg)
_(r,oH)
var cI=_mz(z,'exception',['bindrefresh',1,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,cI)
var cF=_v()
_(r,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',6,'bounces',1,'class',2,'enhanced',3,'throttle',4],[],e,s,gg)
var lK=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',13,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,14,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
}
bO.wxXCkey=1
_(lK,eN)
var aL=_v()
_(lK,aL)
if(_oz(z,16,e,s,gg)){aL.wxVkey=1
var xQ=_mz(z,'movie-card',['isLogin',-1,'externalCardMovie',17,'movieId',1],[],e,s,gg)
_(aL,xQ)
}
var oR=_n('view')
_rz(z,oR,'class',19,e,s,gg)
var cT=_v()
_(oR,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
var t1=_oz(z,24,cW,oV,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,23,cW,oV,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],1,3950)
return oX
}
cT.wxXCkey=2
_2z(z,21,hU,e,s,gg,cT,'pgcitem','index','key')
var fS=_v()
_(oR,fS)
if(_oz(z,25,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(lK,oR)
var tM=_v()
_(lK,tM)
if(_oz(z,26,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
_(oJ,lK)
var o4=_v()
_(oJ,o4)
var x5=_oz(z,28,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,5417)
_(cF,oJ)
}
var hG=_v()
_(r,hG)
if(_oz(z,29,e,s,gg)){hG.wxVkey=1
var c8=_mz(z,'yoda-slider',['bind:sliderEvent',30,'id',1,'title',2],[],e,s,gg)
_(hG,c8)
}
_ic(x[3],e_,x[0],e,s,r,gg);
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oD.pop()
oD.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/index.wxml'] = [$gwx35_XC_0, './pages/pgc/index.wxml'];else __wxAppCode__['pages/pgc/index.wxml'] = $gwx35_XC_0( './pages/pgc/index.wxml' );
	;__wxRoute = "pages/pgc/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pgc/index.js";define("pages/pgc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(i,n){try{var o=e[i](n),s=o.value}catch(t){return void a(t)}if(!o.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},a=require("../../scripts/md5"),r=require("../../scripts/user-task/utils").userTask,i=require("../../scripts/videoCount").videoCount,n=getApp();n.MoviePage({data:{isLogin:!1,videoEnd:!1,videoId:null,video:{},movie:{},userModel:{},pgcList:[],totalPgcNum:0,starDynamics:!1,isWifi:!1,starDynamicsData:{startX:111,startY:457,num:0},isLongTab:!1,exception:{type:0},loading:!0,ranNum:["o1","red2","f1","g4","b5","y6","f4","g3","red5"],hasRelated:!1,simpleStar:!1,currentTime:0,playTimer:null,endHeight:0},val_cid:"c_movie_77cab80f",onLoad:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.videoId,i=e.currentTime,n=void 0===i?0:i,o=e.support,s=e.from,a.val_val={custom:{from:s}},t.next=4,require.async("../moviesub/scripts/video-util").catch((function(t){a.reportError(t)}));case 4:return a._util=t.sent,t.next=7,a.setData({videoId:r,currentTime:n});case 7:a.initData(),o&&a.stats("view","b_movie_3jwpx9ph_mv",{video_id:r,custom:{type:"friends",support:o,source:"card"}}),"pgc"!==s&&a.stats("view","b_c5o0hije",{productid:r,index:"",custom:{id:r,channel:"",style:"video"}}),a.getVideoMaxHeight();case 11:case"end":return t.stop()}}),t,a)})))()},onShow:function(){n.$user.token&&this.setData({isLogin:!0})},getVideoMaxHeight:function(){var t=n.systemInfoSync(),e=(t.windowWidth,n.px2rpx(t.statusBarHeight)+86),a=n.px2rpx(t.screenHeight),r=Math.floor(2*(a-e)/3);this.VideoMaxHeight=r},onPageScroll:function(t){t.scrollTop>200&&!this.data.hasRelated&&this.setData({hasRelated:!0})},playVideo:function(){var t=this.data.videoId;n.get("_pgc_hadAlertNetworkType")||this.getNetworkType(),this.initPlayTimer(),r.playMovie(t),this.stats("b_movie_ddm07nt2_mc",{video_id:t})},timeUpdate:function(t){var e=t.detail,a=e.currentTime,r=e.duration,i=this.data.video;i.currentTime=a,i.duration=r},initPlayTimer:function(){var t=this.data.video,e=t.playTime,a=void 0===e?0:e;this.data.playTimer=setInterval((function(){a++,t.playTime=a}),1e3)},clearPlayTimer:function(){clearTimeout(this.data.playTimer)},commitStats:function(){var t=this.data,e=t.video,a=t.videoId;if(e){var r=e.currentTime,i=e.duration,o=e.playTime,s=r?Math.round(r):0,c=i?Math.round(i):0,u=o?Math.round(o):0,d=Math.floor(100*(u/c).toFixed(2)),p=d>90;if(u>0){var h={user_id:n.$user.userId,trailer_play_time:s,trailer_time:c,custom:{id:a,elapsed:u,percent:d,finished:p,channel:n.channelId,autoplay:1,video_id:a}};this.stats("view","b_movie_8cskscyn_mv",h),this.stats("b_movie_klozqs7n_mc",h)}}},getNetworkType:function(){var t=this,e=this;wx.getNetworkType({success:function(a){"wifi"!=a.networkType.toLowerCase()&&(e.pauseVideo(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==n.$theme?"#333":"#02BB00",success:function(a){a.confirm&&(n.set("_pgc_hadAlertNetworkType","hadAlertNetworkType"),e.goonVideo(),t.setData({isWifi:!0},(function(){setTimeout((function(){t.setData({isWifi:!1})}),1e3)})))}}))}})},pauseVideo:function(){var t=this.data.videoId;r.pauseMovie(2,t),wx.createVideoContext("pgcVideo").pause(),this.clearPlayTimer()},goonVideo:function(){this.data.videoId,wx.createVideoContext("pgcVideo").play()},onRedirect:function(t){var e=this.data.videoId,a=t.currentTarget.dataset.url;this.setTag("movie",{c_movie_77cab80f:{bid:"b_fb4li6os",index:"",productid:e,type:"video",id:e,channel:"",style:""}}),this.stats("b_fb4li6os",{productid:e,index:"",type:"video",custom:{id:e,channel:"",style:""}}),n.goto(a,!0)},onUnload:function(){this.clearPlayTimer(),this.commitStats()},setVideoInfo:function(t){var e,a=n.px2rpx(t.width),r=n.px2rpx(t.height),i=t.height>t.width,o={width:a,isVertical:i,height:e=i?r>this.VideoMaxHeight?this.VideoMaxHeight:r:n.px2rpx(225),fixedHeight:e};this.setData({videoInfo:o})},initData:function(){var t=this,e=this.data.videoId;this.fetchData(e).then((function(e){e.id&&(t.setData({loading:!1,exception:{type:0}}),t.setVideoData(e),t.getRelate(e.id).then((function(e){var a=e.pgcList.length;if(0!==a){var r=e.pgcList.slice(0,5),i=t.formatPgcList(r);t.setData({pgcList:i,totalPgcNum:a})}else t.setData({totalPgcNum:a})})),t.plusPlayNum(t.data.videoId))})).catch((function(e){t.handleDataError(e)}))},handleDataError:function(t){this.setData({exception:{type:2}}),this.reportError(t)},setVideoData:function(a){var r=this;return t(regeneratorRuntime.mark((function t(){var i,o,s,c,u,d,p,h,v,l,m,f,g;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=a.url,o=a.isApprove,s=a.approve,c=a.shareTitle,u=a.tl,d=a.count,p=a.created,h=a.img,a.id,p=r._util.createData(p),v=r._util.numFormat(s),d=r._util.playFromt(d),c=c.length<23?c:c.slice(0,23)+"...",l=n.img(h,{w:417,h:334}),m={url:i,isApprove:o,approve:s,shareTitle:c,shareIcon:l,tl:u,count:d,created:p,approveShow:v},f=a.userModel,a.userModel&&(f.avatarUrl=n.img(f.avatarUrl||"https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png",68,68)),g={},a.movie&&(g=e({},a.movie,{id:a.movieId})),r.setVideoInfo(a),r.setData({video:m,movie:g,userModel:f});case 13:case"end":return t.stop()}}),t,r)})))()},getRelate:function(t){var e=this;return n.request().get("/mmdb/pgc/video/related.json").header({"content-type":"application/json;charset=utf-8",channelId:n.channelId}).query({videoId:t}).host("api").end().then((function(t){if(200===t.statusCode)return t.body.data})).catch((function(t){e.reportError(t)}))},fetchData:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",n.request().get("/mmdb/movie/video/feed/"+e+".json").header({"content-type":"application/json;charset=utf-8",token:n.$user.token,channelId:n.channelId}).query({}).host("api").end().then((function(t){if(200===t.statusCode)return t.body.data})).catch((function(t){a.reportError(t)})));case 1:case"end":return t.stop()}}),t,a)})))()},getpgcVideo:function(){return this.pgcVideo||(this.pgcVideo=wx.createVideoContext("pgcVideo")),this.pgcVideo},videoReplay:function(){var t=this.data.videoId;this.setTag("movie",{c_movie_77cab80f:{bid:"b_fb4li6os",index:"",productid:t,type:"video",id:t,channel:"",style:""}}),this.stats("b_fb4li6os",{productid:t,index:"",type:"video",custom:{id:t,channel:"",style:""}}),this.getpgcVideo().play(),this.setData({videoEnd:!1}),this.plusPlayNum(this.data.videoId)},plusPlayNum:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i({videoId:e,type:2}).then().catch((function(t){a.reportError(t)}));case 2:case"end":return t.stop()}}),t,a)})))()},starVideo:function(a){var r=this;return t(regeneratorRuntime.mark((function i(){var o,s,c,u;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=r.data.video.isApprove,s=a.touches[0].clientX,c=a.touches[0].clientY,u=e({},r.data.starDynamicsData,{startX:s,startY:c}),i.next=6,r.setData({starDynamicsData:u});case 6:n.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var a=t(regeneratorRuntime.mark((function t(){var a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.setData({isLogin:!0}),!r.data.isLongTab){t.next=10;break}if(r.setData({isLongTab:!1}),!o){t.next=7;break}return t.abrupt("return");case 7:r.postStar();case 8:t.next=20;break;case 10:if(!o){t.next=17;break}return a=e({},r.data.starDynamicsData,{num:0}),r.setData({starDynamicsData:a}),r.deleteStar(),t.abrupt("return");case 17:r.createAni2(),wx.vibrateShort({}),r.postStar();case 20:case"end":return t.stop()}}),t,r)})));return function(){return a.apply(this,arguments)}}()});case 7:case"end":return i.stop()}}),i,r)})))()},postStar:function(){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.video.isApprove,i=a.data.video.approve+1,o=a._util.numFormat(i),a.setData({video:Object.assign(a.data.video,{isApprove:!r,approve:i,approveShow:o})}),t.next=6,a.prepareCommonParam();case 6:return s=t.sent,c=e({},s,{videoId:parseInt(a.data.videoId)}),t.abrupt("return",n.request().post("/review/pgc/video/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(c).host("api").end().then().catch((function(t){a.reportError(t)})));case 9:case"end":return t.stop()}}),t,a)})))()},deleteStar:function(){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.video.isApprove,i=(i=a.data.video.approve)>1?i-1:0,o=a._util.numFormat(i),a.setData({video:Object.assign(a.data.video,{isApprove:!r,approve:i,approveShow:o})}),t.next=7,a.prepareCommonParam();case 7:return s=t.sent,c=e({},s,{videoId:parseInt(a.data.videoId)}),t.abrupt("return",n.request().delete("/review/pgc/video/approve.json").query(c).host("api").end().then().catch((function(t){a.reportError(t)})));case 10:case"end":return t.stop()}}),t,a)})))()},touchEnd:function(){this.data.starDynamics&&this.setData({starDynamics:!1,isLongTab:!0})},longTabStar:function(a){var r=this;return t(regeneratorRuntime.mark((function i(){return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:n.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){var i=t(regeneratorRuntime.mark((function t(){var i,n,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.touches[0].clientX,n=a.touches[0].clientY,o=e({},r.data.starDynamicsData,{startX:i,startY:n}),t.next=5,r.setData({starDynamicsData:o,starDynamics:!0});case 5:s=setInterval((function(){wx.vibrateShort({}),r.data.starDynamics?(r.data.starDynamicsData.num<999?o=e({},r.data.starDynamicsData,{num:r.data.starDynamicsData.num+1}):(o=e({},r.data.starDynamicsData,{num:"999+"}),clearInterval(s)),r.setData({starDynamicsData:o})):clearInterval(s)}),100);case 6:case"end":return t.stop()}}),t,r)})));return function(){return i.apply(this,arguments)}}()});case 1:case"end":return i.stop()}}),i,r)})))()},formatPgcList:function(t){var e=this;return t.forEach((function(t){var a=t.images&&t.images[0]&&t.images[0].url;if(t.dur=0===t.dur?"":e._util.playDur(t.dur),t.isVertical=!!(t.height&&t.width&&t.height>t.width),t.posterUrl=e.cutPoster(a),t.isVertical){var r=156*(t.width/t.height);t.verticalImg=n.img(a,{w:r,h:156})}t.user&&t.user.avatarurl&&(t.userAvatar=n.img(t.user.avatarurl,28,28))})),t},toLoadMore:function(){var t=this;this.getRelate(this.data.videoId).then((function(e){var a=e.pgcList,r=t.formatPgcList(a);t.setData({pgcList:r})}))},onShareAppMessage:function(){var t=this.data,e=t.videoId,a=t.userModel.id,r="/pages/pgc/index?videoId="+e+"&support=3";r="pages/movie/index?"+n.shareParams({redirect:r});var i=this.data.video.shareTitle,o=this.data.video.shareIcon;return this.stats("b_movie_8sft1xlo_mc",{video_id:e}),{path:r,title:i,imageUrl:o,reportParams:{shareType:1,contentId:e,ownerUserId:a}}},endedVideo:function(){this.getpgcVideo().exitFullScreen(),this.setData({videoEnd:!0,endHeight:this.data.videoInfo.height})},doNoting:function(){},prepareCommonParam:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,o,s,c,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=getApp(),i=r.$user.token,n=Date.now(),o=r.channelId,s=Math.floor(96*Math.random()+5),c=a("method=GET&token="+i+"&timestamp="+n+"&User-Agent=wxapp&index="+s+"&channelId="+o+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA"),u=void 0,t.next=10,r.getFingerprint().then((function(t){u=t}));case 10:return d={token:i,sign:c,ci:r.$location.city?r.$location.city.id:1,clientType:"wechat_small_program",channelId:o,uuid:r.$uuidV2,wechatFingerprint:u,version_name:r.version||"wallet-v1.0.0"},t.abrupt("return",d);case 12:case"end":return t.stop()}}),t,e)})))()},createAni2:function(){for(var t=this,e=[],a=["red","b","f","g","y","o"],r=0;r<9;r++)e.push(""+a[Math.floor(6*Math.random())]+(Math.floor(6*Math.random())+1));this.setData({simpleStar:!0,ranNum:e},(function(){setTimeout((function(){t.setData({simpleStar:!1})}),500)}))},cutPoster:function(t){return t?n.img(t,204,156):""},pageScroll:function(t){var e=t.detail.scrollTop,a=this.data.videoInfo,r=a.isVertical,i=a.height,o=a.fixedHeight,s=n.px2rpx(225);if(r){var c=s;i>=s&&i<=this.VideoMaxHeight&&(c=o-n.px2rpx(e)),c<=s&&(c=s),c>this.VideoMaxHeight&&(c=this.VideoMaxHeight),c!==i&&c<=this.VideoMaxHeight&&this.setData(function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},"videoInfo.height",c))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/pgc/index.js'});require("pages/pgc/index.js");