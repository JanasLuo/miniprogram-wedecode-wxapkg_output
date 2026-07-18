var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packageGuessing/pages/betPage/betPage.json'] = {"navigationBarTitleText":"竞猜","usingComponents":{}};
		__wxAppCode__['packageGuessing/pages/betRecord/betRecord.json'] = {"navigationBarTitleText":"竞猜明细","usingComponents":{}};
		__wxAppCode__['packageGuessing/pages/ctrhistory/ctrhistory.json'] = {"usingComponents":{}};
		__wxAppCode__['packageGuessing/pages/votePage/votePage.json'] = {"usingComponents":{}};
		__wxAppCode__['packageGuessing/pages/voteRank/voteRank.json'] = {"usingComponents":{},"navigationBarBackgroundColor":"#ffffff","navigationBarTitleText":"点赞助力"};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['packageGuessing/chunk_0',['packageGuessing/pages/betPage/betPage',]],['packageGuessing/chunk_1',['packageGuessing/pages/betRecord/betRecord',]],['packageGuessing/chunk_2',['packageGuessing/pages/ctrhistory/ctrhistory',]],['packageGuessing/chunk_3',['packageGuessing/pages/votePage/votePage',]],['packageGuessing/chunk_4',['packageGuessing/pages/voteRank/voteRank',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'teams']])
Z([3,'id'])
Z([3,'myItem'])
Z([[6],[[7],[3,'item']],[3,'players']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'beted']])
Z([[6],[[7],[3,'item']],[3,'teamUnit']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./packageGuessing/pages/betPage/betPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
var bO=_v()
_(eN,bO)
if(_oz(z,5,lK,oJ,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,6,lK,oJ,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,3,cI,fE,oD,gg,oH,'myItem','index','index')
return cF
}
oB.wxXCkey=2
_2z(z,0,xC,e,s,gg,oB,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/betPage/betPage.wxml'] = [$gwx13_XC_0, './packageGuessing/pages/betPage/betPage.wxml'];else __wxAppCode__['packageGuessing/pages/betPage/betPage.wxml'] = $gwx13_XC_0( './packageGuessing/pages/betPage/betPage.wxml' );
	;__wxRoute = "packageGuessing/pages/betPage/betPage";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/betPage/betPage.js";define("packageGuessing/pages/betPage/betPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),e=require("../../../utils/util");Page({data:{x:290,y:550,isNewOpen:!0,indexs:"",index:0,id:null,groupnumber:null,hide:"block",edit:"true",dis:"none",dis1:"block",addContestants:"",groupTitle:"",groupWinArr:"",group:[],teams:[],iteminfos:"",title:"",picker:"",eliminationPosition:[],luckyloserPosition:"",openId:"",itemId:"",itemType:"",tournamentId:"",teamIndex:0,hasMoreData:!0,getPermission:"",getPermissions:"",TOUROWNER:"",TOURNAMENT:"",SYSADMIN:"",setsType:[],setType:"",teamIdx:"",beted:!1,keywords:"",imgW:0,imgH:0},imgLoad:function(t){var e=t.detail.width/t.detail.height;this.setData({imgW:160,imgH:160/e})},tap:function(t){var e={itemId:this.data.itemId,name:"",title:t.target.dataset.title,tournamentId:this.data.tournamentId};if(this.data.id===t.target.dataset.id)return e={itemId:this.data.itemId,name:"",tournamentId:this.data.tournamentId},this.groupData(e),this.setData({indexs:"",id:"",groupTitle:"",title:"",itemType:""}),!1;this.setData({indexs:t.target.dataset.id,groupTitle:t.target.dataset.title,hide:"none",id:t.target.dataset.id,title:t.target.dataset.title}),this.groupData(e),this.setData({})},itemTap:function(t){var e=this.data.iteminfos,a=this.data.setsType,i=t.target.dataset.index,n=e[i];this.setData({itemId:n.id,teamIndex:i,setType:a[i]}),this.setData({index:t.target.dataset.index}),this.getList()},bet:function(a){var i=this,n=a.currentTarget.dataset.teamId,s=a.currentTarget.dataset.teamName,o=wx.getStorageSync("profile");if(console.log("profile",o),o&&o.mobile){if(console.log("开始下注"),i.data.beted)return void wx.showModal({title:"提示",content:"不允许重复竞猜！",showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}});wx.showModal({title:"提示",content:"当前赛事只允许竞猜一次，确定竞猜该项目的冠军吗？",showCancel:!0,success:function(a){if(a.confirm)console.log("用户点击确定"),e.post(t.globalData.url+"tp-base/api/guessingbetrecord/save",{name:o.nickName+"竞猜冠军为："+s,tournamentId:i.data.tournamentId,itemId:i.data.itemId,championName:s,championId:n,betPoints:100,betOpenid:o.wxOpenid,contact:o.realName,mobile:o.mobile,betNickname:o.nickName},(function(t){console.log("res1 = ",t),400==t.data.code&&wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}}),i.getList()}));else if(a.cancel)return}})}else wx.showModal({title:"提示",content:"您还未留联系电话，点击确认跳转到个人资料维护页面。",showCancel:!0,success:function(t){if(t.confirm)console.log("用户点击确定"),wx.navigateTo({url:"/pages/profile/profile?from=betPage"});else if(t.cancel)return}})},search:function(t){var e=t.detail.value;console.log("keywords = ",e),this.setData({keywords:e}),this.getList()},edit:function(t){var e=t.currentTarget.dataset.index,a=this.data.teams;a[e].dis="block",a[e].dis1="none",this.setData({})},onLoad:function(a){var i=this,n=wx.getStorageSync("openId"),s=a.id,o=a.itemId;this.setData({tournamentId:s,isHis:a.isHis,openId:n}),a.title&&(i.setData({title:a.title,itemId:a.itemId}),o=a.itemId),e.requestGet(t.globalData.url+"tp-base/api/guessingconfig/getItemList",{tournamentId:i.data.tournamentId,isHis:i.data.isHis},(function(t){"[]"!=JSON.stringify(t.data.data)&&i.setData({iteminfos:t.data.data,itemId:o||t.data.data[0].id}),i.getList()}))},xiangqing:function(t){if(this.data.getPermission>0||this.data.getPermissions>0){var e=t.currentTarget.dataset.xiangqing;this.setData({isNewOpen:!1}),wx.navigateTo({url:"/pages/xiangqing/xiangqing?itemId="+e.itemId+"&tournamentId="+e.tournamentId+"&id="+e.id+"&SYSADMIN="+this.data.SYSADMIN+"&TOUROWNER="+this.data.TOUROWNER+"&TOURNAMENT="+this.data.TOURNAMENT})}},personalData:function(t){var e=t.currentTarget.dataset.xiangqing,a=e.id;wx.navigateTo({url:"/statistics/pages/personalTourData/personalTourData?itemId="+e.itemId+"&tournamentId="+e.tournamentId+"&playerId="+a+"&catId="+e.catId+"&name="+encodeURIComponent(e.name)})},gotoBetRecord:function(t){if(this.data.beted){var e=JSON.stringify(this.data.iteminfos);wx.navigateTo({url:"/packageGuessing/pages/betRecord/betRecord?tournamentId="+this.data.tournamentId+"&itemId="+this.data.itemId+"&iteminfos="+e})}else wx.showModal({title:"提示",content:"请竞猜后再查看竞猜记录！",showCancel:!1,success:function(t){if(t.confirm)console.log("用户点击确定");else if(t.cancel)return}})},onShow:function(){},onReachBottom:function(){},getList:function(){var a=this;this.setData({matchLoading:!0});var i=a.data.keywords;e.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/getTeamList",{itemId:a.data.itemId,tournamentId:a.data.tournamentId,name:i,order:"teamName",current:1,size:500},(function(i){if(400==i.data.code);else{var n=!1;console.log("res.data.data",i.data.data),i.data.data&&i.data.data.length>0?e.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/list",{tournamentId:a.data.tournamentId,betOpenid:t.globalData.openId,current:1,size:100},(function(t){if(400==t.data.code);else if(t.data.data.records&&t.data.data.records.length>0){n=!0;for(var e=0;e<t.data.data.records.length;e++)for(var s=0;s<i.data.data.length;s++)if(t.data.data.records[e].championId==i.data.data[s].teamId){i.data.data[s].beted=!0;break}}console.log("res.data.data"),a.setData({teams:i.data.data,beted:n})})):a.setData({teams:[]})}a.setData({matchLoading:!1})}))},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/betPage/betPage.js'});require("packageGuessing/pages/betPage/betPage.js");$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./packageGuessing/pages/betRecord/betRecord.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = [$gwx13_XC_1, './packageGuessing/pages/betRecord/betRecord.wxml'];else __wxAppCode__['packageGuessing/pages/betRecord/betRecord.wxml'] = $gwx13_XC_1( './packageGuessing/pages/betRecord/betRecord.wxml' );
	;__wxRoute = "packageGuessing/pages/betRecord/betRecord";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/betRecord/betRecord.js";define("packageGuessing/pages/betRecord/betRecord.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{iteminfos:[{id:1,name:"投注项目1"},{id:2,name:"投注项目2"}],testList:[{level:"用户头像"},{level:"用户头像"},{level:"用户头像"}],hasMoreData:!1,index:0,current:1},itemTap:function(t){var a=this.data.iteminfos[t.target.dataset.index];this.setData({itemId:a.id,current:1,index:t.target.dataset.index}),this.getList(1)},onLoad:function(t){var a=t.tournamentId,e=t.itemId,n=JSON.parse(t.iteminfos);if(n&&n.length>0)for(var i=0;i<n.length;i++)if(e==n[i].id){this.setData({index:i});break}this.setData({tournamentId:a,itemId:e,iteminfos:n}),this.getList(1)},getList:function(e){var n=this;null==e&&(e=n.data.current),this.setData({matchLoading:!0}),a.requestGet(t.globalData.url+"tp-base/api/guessingconfig/getItemList",{tournamentId:n.data.tournamentId,isHis:n.data.isHis},(function(t){console.log("iteminfos",t.data.data),"[]"!=JSON.stringify(t.data.data)&&n.setData({iteminfos:t.data.data})})),a.requestGet(t.globalData.url+"tp-base/api/guessingbetrecord/list",{itemId:n.data.itemId,tournamentId:n.data.tournamentId,current:e,size:10},(function(t){console.log("res=",t),400==t.data.code||function(t,a){var e=a.data.data.records;console.log("pageUtil");var n=t.data.teams,i=t.data.current?t.data.current:1,d=!0;1===t.data.current&&(n=[]);var s=e;if("{}"!=JSON.stringify(a.data.data)&&(a.data.data.current===a.data.data.pages?(d=!1,i=a.data.data.current):a.data.data.current<a.data.data.pages&&(d=!0,i=a.data.data.current+1)),"[]"!=JSON.stringify(s))for(var r=0;r<s.length;r++)for(var o=0;o<n.length;o++)if(s[r].id===n[o].id){n.splice(o,1);break}n=n.concat(s),t.data.hasMoreData=d,t.setData({current:i,teams:n})}(n,t),n.setData({matchLoading:!1})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.data.hasMoreData&&this.getList()},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/betRecord/betRecord.js'});require("packageGuessing/pages/betRecord/betRecord.js");$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'personal-content'])
Z([[7],[3,'playerReport']])
Z([3,'index'])
Z([[2,'||'],[[2,'<='],[[7],[3,'index']],[1,2]],[[7],[3,'isShowMore']]])
Z([[2,'&&'],[[7],[3,'playerReport']],[[2,'>'],[[6],[[7],[3,'playerReport']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[7],[3,'tournamentList']],[[6],[[7],[3,'tournamentList']],[3,'length']]])
Z([[7],[3,'tournamentList']])
Z(z[2])
Z([3,'match-list'])
Z([[7],[3,'index']])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'bannerUrl']])
Z(z[9])
Z([[6],[[7],[3,'favoritescount']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'STATUS']])
Z([3,'isShowMore'])
Z([3,'match-bottom-right'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'PLAYER_COUNT']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'playerShow']]],[[2,'=='],[[6],[[7],[3,'item']],[3,'playerShow']],[1,'Y']]]])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./packageGuessing/pages/ctrhistory/ctrhistory.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var cT=_n('view')
_rz(z,cT,'class',0,e,s,gg)
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,3,lY,oX,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,1,cW,e,s,gg,oV,'item','index','index')
var hU=_v()
_(cT,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(r,cT)
var fS=_v()
_(r,fS)
if(_oz(z,5,e,s,gg)){fS.wxVkey=1
var b3=_v()
_(fS,b3)
var o4=function(o6,x5,f7,gg){
var h9=_mz(z,'view',['class',8,'data-index',1],[],o6,x5,gg)
var o0=_mz(z,'view',['class',10,'data-bannerUrl',1,'data-fIndex',2,'data-follow',3,'data-id',4],[],o6,x5,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,15,o6,x5,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,16,o6,x5,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(h9,o0)
var lCB=_n('view')
_rz(z,lCB,'class',17,o6,x5,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,18,o6,x5,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,19,o6,x5,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(h9,lCB)
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,6,o4,e,s,gg,b3,'item','index','index')
}
else{fS.wxVkey=2
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/ctrhistory/ctrhistory.wxml'] = [$gwx13_XC_2, './packageGuessing/pages/ctrhistory/ctrhistory.wxml'];else __wxAppCode__['packageGuessing/pages/ctrhistory/ctrhistory.wxml'] = $gwx13_XC_2( './packageGuessing/pages/ctrhistory/ctrhistory.wxml' );
	;__wxRoute = "packageGuessing/pages/ctrhistory/ctrhistory";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/ctrhistory/ctrhistory.js";define("packageGuessing/pages/ctrhistory/ctrhistory.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),a=getApp();Page({data:{isShowMore:!1,tournamentList:[],playerReport:[],playerTitle:"",options:{},msg:"正在查询中，请稍后..."},toggleMore:function(){this.setData({isShowMore:!this.data.isShowMore})},getTournamentList:function(){var e=this,i={id:this.options.playerId};t.requestGet(a.globalData.url+"ywh-statistical/api/sysstatisticsreport/getTournamentInfoByPlayerId",i,(function(a){if(400==a.data.code)e.setData({msg:a.data.msg});else if(a.data.data){var i=a.data.data;i.forEach((function(a,e){a.LOCATION=t.replaceSpecialChar(a.LOCATION),a.NAME=t.replaceSpecialChar(a.NAME),a.PLAYER_COUNT=t.getMillion(a.PLAYER_COUNT),a.VIEW_COUNTS=t.getMillion(a.VIEW_COUNTS),a.ITEMTEAMS&&a.ITEMTEAMS.length&&a.ITEMTEAMS.forEach((function(a,e){var i=t.strlen(a.teamName);a.teamNameCss="",i>8&&(a.teamNameCss="small"),i>12&&(a.teamNameCss="min"),a.teamName=a.teamName.replace("+","/"),a.teamName=a.teamName.replace("\n","/"),a.teamList=a.teamName.split("/")}))})),e.setData({tournamentList:i,msg:i?"":"未查询到该选手的历史参赛记录。参加网球记上的比赛，并提供身份证号才有记录哦！"})}}))},getPlayerReport:function(){var e=this,i={catId:this.options.catId};t.requestGet(a.globalData.url+"ywh-statistical/api/sysstatisticsreport/getPlayReport",i,(function(t){if(400==t.data.code);else if(t.data.data){var a=t.data.data;a.forEach((function(t,a){t.WIN_RATE=100*(t.WIN_TIMES/t.ATTEND_TIMES).toFixed(4)+"%",t.FAIL_TIMES=t.ATTEND_TIMES-t.WIN_TIMES})),e.setData({playerReport:a})}}))},goMatchDetail:function(t){var a=t.currentTarget.dataset;wx.navigateTo({url:"/statistics/pages/personalMatchData/personalMatchData?id="+a.id+"&itemId="+a.itemid+"&teamId="+a.teamid+"&title="+encodeURIComponent(a.title)})},onLoad:function(t){this.options=t,this.setData({playerTitle:decodeURIComponent(t.name)}),this.getTournamentList(),this.getPlayerReport()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/ctrhistory/ctrhistory.js'});require("packageGuessing/pages/ctrhistory/ctrhistory.js");$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'player']])
Z([[2,'>'],[[6],[[7],[3,'candidateData']],[3,'voteCount']],[1,0]])
Z([[6],[[7],[3,'candidateData']],[3,'playerId']])
Z(z[2])
Z([3,'bottom'])
Z([[6],[[7],[3,'voteItemConfig']],[3,'subTitle']])
Z([[6],[[7],[3,'voteItemConfig']],[3,'award']])
Z([[6],[[7],[3,'voteItemConfig']],[3,'rule']])
Z([[6],[[7],[3,'voteItemConfig']],[3,'startDate']])
Z([[6],[[7],[3,'voteItemConfig']],[3,'endDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./packageGuessing/pages/votePage/votePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var xIB=_v()
_(r,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_v()
_(hMB,cOB)
if(_oz(z,1,cLB,fKB,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
return hMB
}
xIB.wxXCkey=2
_2z(z,0,oJB,e,s,gg,xIB,'item','index','')
var bGB=_v()
_(r,bGB)
if(_oz(z,2,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(r,oHB)
if(_oz(z,3,e,s,gg)){oHB.wxVkey=1
}
var oPB=_n('view')
_rz(z,oPB,'class',4,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,5,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,6,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,7,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(oPB,eTB)
if(_oz(z,8,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(oPB,bUB)
if(_oz(z,9,e,s,gg)){bUB.wxVkey=1
}
lQB.wxXCkey=1
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(r,oPB)
bGB.wxXCkey=1
oHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/votePage/votePage.wxml'] = [$gwx13_XC_3, './packageGuessing/pages/votePage/votePage.wxml'];else __wxAppCode__['packageGuessing/pages/votePage/votePage.wxml'] = $gwx13_XC_3( './packageGuessing/pages/votePage/votePage.wxml' );
	;__wxRoute = "packageGuessing/pages/votePage/votePage";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/votePage/votePage.js";define("packageGuessing/pages/votePage/votePage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{candidateData:null,player:[{name:"",school:"",image:"",rank:"",number:"",province:"",sex:"",birth:""}],info:[{text:"参加本次比赛的运动员，获得点赞最多的前3名，获得<2023“穗明杯”东莞站推广大使>称号，并颁发获奖证书及“穗明杯”冠军毛巾1条。"},{text:"评选时间：2023年3月27日12:00至3月31日17:00止。"},{text:"每个微信号可以投票一次，无需关注。"}]},onLoad:function(e){var o=e.voteItemId,n=e.id,i=this;a.requestGet(t.globalData.url+"tp-base/api/voteitemconfig/detail",{id:o},(function(t){i.setData({voteItemConfig:t.data.data})})),a.requestGet(t.globalData.url+"tp-base/api/votecandidatedata/detail",{id:n,voteItemId:o},(function(t){console.log(t.data.data),i.setData({candidateData:t.data.data})}))},vote:function(e){var o=this.data.candidateData;wx.showModal({title:"确认投票",content:"您只有一次投票机会，确定把选票投给他（她）吗？",success:function(e){if(e.confirm){var n={candidateId:o.id,voteItemId:o.voteItemId};a.requestGet(t.globalData.url+"tp-base/api/votecandidatedata/vote",n,(function(t){t.data.success?(console.log("res1",t),wx.showModal({title:"提示",content:"投票成功，感谢您的助力！",showCancel:!1,success:function(t){t.confirm&&wx.redirectTo({url:"../voteRank/voteRank?id="+o.voteItemId})}})):(console.log("res1.data.msg",t.data.msg),wx.showToast({title:t.data.msg,icon:"none",duration:2e3}))}))}}})},showStatistics:function(t){var a=this.data.candidateData;wx.navigateTo({url:"/statistics/pages/personalTourData/personalTourData?playerId="+a.id+"&catId="+a.playerId+"&name="+encodeURIComponent(a.title)})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.title),path:"/packageGuessing/pages/votePage/votePage?id="+this.data.candidateData.id+"&voteItemId="+this.data.candidateData.voteItemId}},onShareTimeline:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.name),query:"id="+this.data.candidateData.id+"&voteItemId="+this.data.candidateData.voteItemId}}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/votePage/votePage.js'});require("packageGuessing/pages/votePage/votePage.js");$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'lstData']])
Z([3,'viewDetail'])
Z([3,'student'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'voteItemId']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'voteCount']],[1,0]])
Z([[2,'<='],[[6],[[7],[3,'item']],[3,'rank']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./packageGuessing/pages/voteRank/voteRank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var xWB=_v()
_(r,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['bindtap',1,'class',1,'data-id',2,'data-vote-item-id',3],[],cZB,fYB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,5,cZB,fYB,gg)){o4B.wxVkey=1
var l5B=_v()
_(o4B,l5B)
if(_oz(z,6,cZB,fYB,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
}
o4B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=2
_2z(z,0,oXB,e,s,gg,xWB,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageGuessing/pages/voteRank/voteRank.wxml'] = [$gwx13_XC_4, './packageGuessing/pages/voteRank/voteRank.wxml'];else __wxAppCode__['packageGuessing/pages/voteRank/voteRank.wxml'] = $gwx13_XC_4( './packageGuessing/pages/voteRank/voteRank.wxml' );
	;__wxRoute = "packageGuessing/pages/voteRank/voteRank";__wxRouteBegin = true;__wxAppCurrentFile__="packageGuessing/pages/voteRank/voteRank.js";define("packageGuessing/pages/voteRank/voteRank.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{current:1,voteItemId:null,hasMoreData:!0,lstData:[],keywords:"",person:[{name:"",school:"",image:"",rank:"",number:""}]},viewDetail:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.voteItemId;wx.navigateTo({url:"../votePage/votePage?id="+a+"&voteItemId="+e})},onLoad:function(e){var o=e.id,r=this;r.setData({voteItemId:o});var n={id:o};a.requestGet(t.globalData.url+"tp-base/api/voteitemconfig/detail",n,(function(t){console.log("res",t.data.data),r.setData({voteItemConfig:t.data.data})}))},onReady:function(){},onShow:function(){this.setData({current:1,lstData:[]}),console.log("onshow current",this.data.current),this.getList(),console.log("onshow current end",this.data.current)},onHide:function(){},onUnload:function(){},getSearch:function(t){this.setData({current:1,keywords:t.detail.value,lstData:[]}),console.log("current=",this.data.current),console.log("keywords=",t.detail.value),console.log("this.data.keywords=",this.data.keywords),this.getList()},getList:function(){var e=this;console.log("getList that.data.current = "+e.data.current);var o={current:e.data.current,voteItemId:e.data.voteItemId,title:e.data.keywords?e.data.keywords:""};a.requestGet(t.globalData.url+"tp-base/api/votecandidatedata/list",o,(function(t){!function(t,a,e){var o=t.data.lstData,r=1,n=!0;1==t.data.current&&(console.log("pageUtil that.data.current == 1"),o=[]);var s=a;"{}"!=JSON.stringify(e.data.data)&&(e.data.data.current===e.data.data.pages?(n=!1,r=e.data.data.current):e.data.data.current<e.data.data.pages&&(n=!0,r=e.data.data.current+1)),o=o.concat(s),t.data.hasMoreData=n,t.setData({current:r,lstData:o})}(e,t.data.data.records,t)}))},onReachBottom:function(){this.data.hasMoreData?this.getList():this.setData({hasMoreData:this.data.hasMoreData})},onPullDownRefresh:function(){this.setData({current:1,lstData:[]}),this.getList(),wx.stopPullDownRefresh()},onShareAppMessage:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.title),path:"/packageGuessing/pages/voteRank/voteRank?id="+this.data.voteItemId}},onShareTimeline:function(){return{title:a.replaceSpecialChar(this.data.voteItemConfig.name),query:"id="+this.data.voteItemId}}});
},{isPage:true,isComponent:true,currentFile:'packageGuessing/pages/voteRank/voteRank.js'});require("packageGuessing/pages/voteRank/voteRank.js");