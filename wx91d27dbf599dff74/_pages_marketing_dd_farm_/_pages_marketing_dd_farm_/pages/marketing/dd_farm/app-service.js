var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_comp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_1',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_2',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/landing_page/index_3',{"navigationStyle":"custom","usingComponents":{"landing-comp":"../landing_comp/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/error/error-content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/error/index',{"component":true,"usingComponents":{"error-content":"./error-content/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/feeds/index',{"component":true,"usingComponents":{"feed-item":"./feeds_item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/gameOne/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/gameTwo/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/components/record/index',{"component":true,"usingComponents":{"error-content":"../error/error-content/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/dd_farm/sign_page/index',{"navigationStyle":"custom","usingComponents":{"nav-bar":"/components/nav-bar/nav-bar","sign-record":"./components/record/index","game-one":"./components/gameOne/index","game-two":"./components/gameTwo/index","feeds":"./components/feeds/index","error":"./components/error/index"}});__wxCodeSpace__.addTemplateDependencies("pages/marketing/dd_farm/sign_page/index",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66 || [];
__WXML_GLOBAL__.ops_set.$gwx66=z;
__WXML_GLOBAL__.ops_init.$gwx66=true;
var nv_require=function(){var nnm={"p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']={};
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']['setPrice'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml']['setPrice']();

f_['./pages/marketing/dd_farm/sign_page/index.wxml']={};
f_['./pages/marketing/dd_farm/sign_page/index.wxml']['feedsStyle'] =f_['./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs'] || nv_require("p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs");
f_['./pages/marketing/dd_farm/sign_page/index.wxml']['feedsStyle']();

f_['./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs'] = nv_require("p_./pages/marketing/dd_farm/sign_page/wxs/feedsStyle.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_getTop = (function (nv_isError,nv_mainData){if (!nv_isError){if (nv_mainData.nv_sendType == 0){return(-240)};if (nv_mainData.nv_sendType == 1){return(-110)}};return(0)});nv_module.nv_exports = ({nv_getTop:nv_getTop,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx66();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/dd_farm/sign_page/api/service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.queryFarmFeeds=exports.getGlbConfig=exports.subscribeMsgShow=exports.reportSubScribe=exports.doFarmSign=exports.queryFarmSignList=exports.queryFarmSignRewardList=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e},r=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("@base/cookie")),o=getApp()||{},t="develop"===o.env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",n=o.systemInfo||{},i={appid:"hot_channel",loginType:"11",clientType:"wxapp",client:"ios"==n.platform?"apple":"android",clientVersion:o.version||"",build:"",osVersion:n.system||"",screen:n.screenWidth+"*"+n.screenHeight||"",networkType:o.networkType||"",d_brand:n.brand||"",d_model:n.model||"",d_name:"",lang:n.language||"",uuid:r.get("wq_unionid")||r.get("unionid")},s=function(r){return{url:t+"/"+r.functionId,channel:"http-direct",eidReport:!0,color:!0,verifyCode:r.verifyCode||"",data:e({functionId:r.functionId,body:JSON.stringify(r.params||{})},i)}};exports.queryFarmSignRewardList=function(){return wx.$.request.post(s({functionId:"miniTask_farmSignRewardList"})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})},exports.queryFarmSignList=function(){return wx.$.request.post(s({functionId:"miniTask_queryFarmSignList"})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})},exports.doFarmSign=function(){return wx.$.request.get(s({functionId:"miniTask_doFarmSign",verifyCode:"3f5a6"})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})},exports.reportSubScribe=function(e){return wx.$.request.post(s({functionId:"subscribeMsgReport",params:e})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})},exports.subscribeMsgShow=function(e){return wx.$.request.post(s({functionId:"subscribeMsgShow",params:e})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})},exports.getGlbConfig=function(e){var r="https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/"+e+".json";return wx.$.request.get({url:r}).then(function(e){return e.body}).catch(function(e){return console.error(e),{code:-1,data:null,message:"获取配置失败"}})},exports.queryFarmFeeds=function(){return wx.$.request.post(s({functionId:"miniTask_queryFarmFeeds",verifyCode:"fb5f7"})).then(function(e){var r=e.body,o=r.code,t=r.message,n=void 0===t?"":t,i=0==o,s=!i&&(n||"errcode:"+o);return i?Promise.resolve(r):Promise.reject(new Error(s))}).catch(function(e){return Promise.reject(e)})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/dd_farm/sign_page/api/service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/dd_farm/sign_page/common/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},t=require("../api/service"),a=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../../../common/subscribe-guider/helper")),i=require("../../../../../common/fe_report/drasdk"),r=require("./enum"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../utils/JDReport")),s=getApp(),o=["DM6O3X7EHNT4amM26m3ZnEC0-3xz4K-vj8DesRB4egU","BBYDG60HZga4s4VOY3-_qbYgSg_ZXSOSQLFR3y_lWec","lgeTh0Xud4lUPzgFZCVi-52sBWTgmYWYZeM5ZL7lNe8"],u=Behavior({properties:{mainData:{type:Object,default:{},observer:function(){this&&this.behaviorInit(),this.secondEntryComp||(console.log("初始化订阅查询"),this.behaviorInitSubscribe(),this.secondEntryComp=!0)}},pageOption:{type:Object,default:{}}},data:{subScribeStatus:!0,templateIds:[]},lifetimes:{created:function(){this.request_going=!1,this.behaviorCanReportTip=!0,this.behaviorCanReportSchedule=!0},ready:function(){},detached:function(){this.clearBehaviorTimer()}},pageLifetimes:{show:function(){this.behaviorCanReportTip=!0,this.behaviorCanReportSchedule=!0}},methods:{behaviorInit:function(){this.selfInit&&this.selfInit()},behaviorCheckMainData:function(t){if(!t||!t.farmSignDailyList||t.farmSignDailyList.length<3||t.farmSignDailyList.length>7)return!1;if(t.signDays!==t.farmSignDailyList.length||t.currentSignDay>t.signDays)return!1;try{(0,i.draCustomInitReport)({opId:3});var a=!1;if(t.farmSignDailyList.forEach(function(e){var i=e.currentSignDay===t.signDays;e.awardNum<=0&&(!i||i&&t.sendType===r.FarmSignEnum.Direct)&&(a=!1)}),a){var n={scene:t.sendType,itemId:t.itemId,signDays:t.signDays,currentSignDay:t.currentSignDay,farmSignDailyList:t.farmSignDailyList.length};(0,i.draCustomErrorReport)(e({opId:3},n))}}catch(e){console.log("校验参数异常",e)}return!0},behaviorInitReport:function(){if(this.behaviorCanReportSchedule){this.behaviorCanReportSchedule=!1;var e=this.data,t=e.mainData,a=e.pageOption,i=void 0===a?{}:a;n.default.exposure({eid:"WsNongchang_Qiandao_QiandaoJinduExpo",eparam:{signdays:t.signDays,signinfo:t.currentSignStatus+t.currentSignDay-1,userSignScene:t.sendType,page_from:i.source||"-100"}})}if(this.behaviorCanReportTip){this.behaviorCanReportTip=!1;var r=this.data.subScribeStatus;n.default.exposure({eid:"WsNongchang_Qiandao_qiandaoTipExpo",eparam:{is_choose:r?1:0}})}},behaviorInitSubscribe:function(){var a=this.data.mainData,r=this;a&&a.msgActivityId&&(0,t.subscribeMsgShow)({activityId:a.msgActivityId,templateIds:o.join(",")}).then(function(e){console.log("这里啊","消息订阅",a.msgActivityId,o.join(","),e),0===e.subCode&&e.data&&e.data.templateIds&&e.data.templateIds.length?r.setData({templateIds:e.data.templateIds}):r.setData({templateIds:[]})}).catch(function(t){var a={type:0,message:t&&t.message};(0,i.draCustomErrorReport)(e({opId:5},a)),r.setData({templateIds:[]})})},behaviorDoSign:function(){var e=this,t=this.data,a=t.mainData,i=t.templateIds,s=t.pageOption,o=void 0===s?{}:s,u=t.subScribeStatus;if(a.currentSignStatus===r.FarmSignStatusEnum.UnSign){var c=wx.canIUse("requestSubscribeMessage"),d=!u||!c||!a.msgActivityId||0===i.length;n.default.click({eid:"WsNongchang_Qiandao_SignButtomClick",eparam:{signdays:a.signDays,signinfo:a.currentSignDay-1,touchstone_expids:a.burriedExpLabel?[a.burriedExpLabel]:-100,userSignScene:a.sendType,page_from:o.source||"-100",is_trigger:d?0:1}}),d?this.behaviorRealDoSing():this.behaviorOrderActive(function(){return e.behaviorRealDoSing()})}},behaviorExposeSignResult:function(e){var t=this.data.mainData,a=e;9===a&&(a=t.sendType===r.FarmSignEnum.Collect&&t.signDays!==t.currentSignDay?1:4),n.default.exposure({eid:"WsNongchang_Qiandao_toastExpo",eparam:{userSignScene:t.sendType,qiandao_result:a}})},behaviorRealDoSing:function(){var e=this;if(!this.request_going){this.request_going=!0;var a=this.data.mainData;(0,i.draCustomInitReport)({opId:4}),(0,t.doFarmSign)().then(function(t){if(e.clearBehaviorTimer(),e.$behaviorTimer=setTimeout(function(){e.request_going=!1},1e3),0===t.subCode&&t.data){e.behaviorCanReportSchedule=!0;var n=t.data;e.selfSignSuccessCallback&&e.selfSignSuccessCallback();var o="";e.behaviorCheckReceiveWater(n),n.rewardStatus===r.FarmRewardStatusEnum.Success?(o="签到成功，收集水滴"+n.awardNum+"g",e.behaviorExposeSignResult(9)):n.rewardStatus===r.FarmRewardStatusEnum.Going?(o="签到成功，水滴发放中",e.behaviorExposeSignResult(3)):(o="抱歉来晚了哦，明天继续吧~",e.behaviorExposeSignResult(2)),o&&e.toast.show({icon:"none",content:o,duration:2e3}),s.event.emit("dd_farm_sign_page_init")}else{if(-1===[102,103,104,107,109,1601,1602,1603,1604].indexOf(t.subCode)||!t.message)throw Error("subCode异常："+t.subCode);102===t.subCode?s.event.emit("dd_farm_sign_page_login"):[107,109,1601,1602,1604].indexOf(t.subCode)&&s.event.emit("dd_farm_sign_page_init"),e.toast.show({icon:"none",content:t.message,duration:2e3}),(0,i.draCustomErrorReport)({opId:4,subCode:t.subCode,itemId:a.itemId,message:t.message}),e.behaviorExposeSignResult(2)}}).catch(function(t){e.clearBehaviorTimer(),e.$behaviorTimer=setTimeout(function(){e.request_going=!1},1e3),(0,i.draCustomErrorReport)({opId:4,subCode:-999,itemId:a.itemId,message:t&&t.message}),e.toast.show({icon:"none",content:"抱歉，签到失败请稍后重试~",duration:2e3}),e.behaviorExposeSignResult(2)})}},behaviorChangeSubscribe:function(){this.setData({subScribeStatus:!this.data.subScribeStatus})},behaviorOpenSetting:function(e){wx.showModal({title:"开启结果",content:"您已取消过订阅消息，需前往设置页面重启订阅消息",success:function(t){t.confirm?wx.openSetting({}):t.cancel&&(console.log("用户点击取消"),e&&e())}})},behaviorCheckReceiveWater:function(t){(0,i.draCustomInitReport)({opId:6});try{var a=this.data.mainData,n={itemId:a.itemId,scene:a.sendType,signDays:a.signDays,currentSignDay:a.currentSignDay,rewardStatus:t.rewardStatus};t.rewardStatus!==r.FarmRewardStatusEnum.Success&&(0,i.draCustomErrorReport)(e({opId:6},n)),(0,i.draCustomInitReport)({opId:7}),t.awardNum>a.farmSignDailyList[a.currentSignDay-1].awardNum&&a.farmSignDailyList[a.currentSignDay-1].awardNum>0&&(0,i.draCustomErrorReport)(e({opId:7},n))}catch(e){console.error("水滴上报处理失败",e)}},behaviorOrderReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};n.default.click({eid:"WsNongchang_Qiandao_QiandaoDingyueClick",eparam:{submsg_status:JSON.stringify(e)}})},behaviorOrderActive:function(e){var t=this;try{console.log("这里啊","微信api订阅");var r=this.data.templateIds;a.delayShow({tplCount:1,delay:800}),wx.requestSubscribeMessage({tmplIds:r,success:function(i){console.log("这里啊","微信api订阅success",i),a.hide();var r=[],n=[],s={};i&&"requestSubscribeMessage:ok"==i.errMsg?(o.forEach(function(e){i[e]?("accept"===i[e]?n.push(e):r.push(e),s[e]=i[e]):s[e]="-100"}),t.behaviorOrderReport(s),n.length&&(t.behaviorReportSub(n),t.setData({templateIds:r})),e&&e()):(t.behaviorOrderReport({"DM6O3X7EHNT4amM26m3ZnEC0-3xz4K-vj8DesRB4egU":"-100","BBYDG60HZga4s4VOY3-_qbYgSg_ZXSOSQLFR3y_lWec":"-100","lgeTh0Xud4lUPzgFZCVi-52sBWTgmYWYZeM5ZL7lNe8":"-100"}),e&&e())},fail:function(i){console.log("这里啊","微信api订阅fail",i),a.hide(),t.behaviorOrderReport({"DM6O3X7EHNT4amM26m3ZnEC0-3xz4K-vj8DesRB4egU":"-100","BBYDG60HZga4s4VOY3-_qbYgSg_ZXSOSQLFR3y_lWec":"-100","lgeTh0Xud4lUPzgFZCVi-52sBWTgmYWYZeM5ZL7lNe8":"-100"}),20004==i.errCode?t.behaviorOpenSetting(e):e&&e()}})}catch(t){e&&e(),(0,i.draCustomErrorReport)({opId:5,message:t&&t.message})}},behaviorReportSub:function(a){var r=this.data.mainData;(0,t.reportSubScribe)({activityId:r.msgActivityId,templateIds:a.join(",")}).catch(function(t){var a={type:1,message:t&&t.message};(0,i.draCustomErrorReport)(e({opId:5},a))})},clearBehaviorTimer:function(){this.$behaviorTimer&&(clearTimeout(this.$behaviorTimer),this.$behaviorTimer=null)}}});exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/dd_farm/sign_page/common/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/dd_farm/sign_page/common/enum.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=exports.FarmSignEnum=void 0;!function(t){t[t.Collect=1]="Collect",t[t.Direct=0]="Direct"}(t||(exports.FarmSignEnum=t={}));var n=exports.FarmSignStatusEnum=void 0;!function(t){t[t.Sign=1]="Sign",t[t.UnSign=0]="UnSign"}(n||(exports.FarmSignStatusEnum=n={}));var i=exports.FarmRewardStatusEnum=void 0;!function(t){t[t.Wait=0]="Wait",t[t.Going=1]="Going",t[t.Success=2]="Success",t[t.Fail=3]="Fail"}(i||(exports.FarmRewardStatusEnum=i={}));
},{isPage:false,isComponent:false,currentFile:'pages/marketing/dd_farm/sign_page/common/enum.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/dd_farm/sign_page/utils/JDReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=void 0;var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../api/JDReport/JDReport")).default.init(),n="WsNongchang_Qiandao",t=wx.getSystemInfoSync().enableDebug,r=exports.ZwReport={exposure:function(r){r.eid&&t&&console.log("[dd_farm_sign_page]子午线曝光埋点----",r),r.eid&&o.exposure(e({pageId:n},r))},click:function(r){r.eid&&t&&console.log("[dd_farm_sign_page]子午线点击埋点----",r),r.eid&&o.click(e({pageId:n},r))},pv:function(r){t&&console.log("[dd_farm_sign_page]子午线pv埋点----",r),o.pv(e({pageId:n},r))}},i={exposure:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.exposure(e)},click:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.click(e)},pv:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};r.pv(e)}};exports.default=i;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/dd_farm/sign_page/utils/JDReport.js'});$gwx66_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_0 || [];
function gz$gwx66_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'process']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_0=true;
var x=['./pages/marketing/dd_farm/landing_comp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = [$gwx66_XC_0, './pages/marketing/dd_farm/landing_comp/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = $gwx66_XC_0( './pages/marketing/dd_farm/landing_comp/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/landing_comp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/landing_comp/index.js";define("pages/marketing/dd_farm/landing_comp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}(require("../../../../common/login/login")),t=require("../../../../common/navigator"),i=require("../../../../common/fe_report/drasdk"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")),a="develop"===wx.getAccountInfoSync().miniProgram.envVersion?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",s=n.default.init();new e.JDComponent({properties:{option:{type:Object,default:{}}},callProcess:0,data:{message:"活动加载中...",process:10},lifetimes:{ready:function(){var e=this;this.globalTimer=this.$setTimeout(function(){e.overTimeNotJump("ready")},1e4),this.init()},detached:function(){this.$clearTimeout(this.globalTimer)}},pageLifetimes:{show:function(){console.log("[landing-comp]","page onshow",this.data.option),s.pv({pageId:"Nongchang_middle"})}},methods:{init:function(){var e=this;this.globalTimer||(this.globalTimer=this.$setTimeout(function(){e.overTimeNotJump("init")},1e4)),console.log("[landing-comp]","init",this.data.option),this.setData({process:60}),this.callProcess=1,o.login({mode:"silent"}).then(function(){e.callProcess=2,e.doAssets()}).catch(function(t){e.callProcess=-1,o.doLogin({navigateType:"redirectTo",isNeedOfficialPin:!0}).then(function(){e.init()}).catch(function(){console.warn("[landing-comp]","login fail by silent",e.callProcess),e.callProcess=-2,e.clearOverTimer()})})},doAssets:function(){var e=this,o=this.data.option,t=o.taskId,i=o.inviteCode,n=o.taskType;this.setData({process:80,message:"正在助力..."});var s=Date.now();this.callProcess=3,wx.$request({method:"post",url:a,retry:0,color:!0,channel:"http-direct",timeout:5e3,verifyCode:"519fd",data:{appid:"hot_channel",functionId:"miniTask_ddFarmJump",body:JSON.stringify({taskId:t,inviteCode:i,taskType:n})},header:{"content-type":"application/x-www-form-urlencoded"}}).then(function(o){var t=o.body;e.callProcess=4,setTimeout(function(){e.callProcess=5,e.assetsHandle(t)},Math.max(600-(Date.now()-s),0)),e.exposure(t)}).catch(function(o){console.warn("[landing-comp]","request fail",o),e.assetsHandle({code:0,data:{jumpUrl:"/pages/index/index"},message:"助力失败，请稍后再试"})})},assetsHandle:function(e){var i=this,n=e.code,a=e.data,s=e.subCode,r=e.message;0==n&&a&&a.jumpUrl?setTimeout(function(){i.callProcess=6,i.clearOverTimer(),(0,t.goto)(a.jumpUrl,"redirectTo")},2e3):0==n&&102==s&&o.doLogin({navigateType:"redirectTo",isNeedOfficialPin:!0}).then(function(){i.init()}).catch(function(){console.warn("[landing-comp]","login fail by subCode",i.callProcess),i.clearOverTimer()}),r&&this.setData({process:100,message:r})},exposure:function(e){var o=this.properties.option,t=e||{},i=t.data,n=t.message,a=o.inviteCode,r=i||{},c=r.expoLabel,l=r.pin,d=r.unionId,u=r.uvrf,p=r.jumpUrl,m={nongchang_toast:n||null,project:{touchstone_expids:[c||null],project_code:"nongchang",page_code:p||null,user:{share_jdpin:a||null,uvrf:u||null,assit_jdpin:l||null,assit_time:Date.now(),assit_unionid:d||null}}};s.exposure({pageId:"Nongchang_middle",eid:"Nongchang_middle_Expo",eparam:m}),s.click({pageId:"Nongchang_middle",eid:"Nongchang_middle_FalseClick",eparam:m})},overTimeNotJump:function(e){console.warn("[landing-comp]","overTimeNotJump",this.callProcess,e),(0,i.draCustomErrorReport)({opId:2,process:this.callProcess})},clearOverTimer:function(){this.$clearTimeout(this.globalTimer),this.globalTimer=null}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/landing_comp/index.js'});require("pages/marketing/dd_farm/landing_comp/index.js");$gwx66_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_1 || [];
function gz$gwx66_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_1=true;
var x=['./pages/marketing/dd_farm/landing_page/index_1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_n('landing-comp')
_rz(z,fE,'option',1,e,s,gg)
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_1.wxml'] = [$gwx66_XC_1, './pages/marketing/dd_farm/landing_page/index_1.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_1.wxml'] = $gwx66_XC_1( './pages/marketing/dd_farm/landing_page/index_1.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/landing_page/index_1";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/landing_page/index_1.js";define("pages/marketing/dd_farm/landing_page/index_1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/page.js").JDPage)({data:{option:null},onLoad:function(t){this.setData({option:t})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/dd_farm/landing_page/index_1.js'});require("pages/marketing/dd_farm/landing_page/index_1.js");$gwx66_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_2 || [];
function gz$gwx66_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_2=true;
var x=['./pages/marketing/dd_farm/landing_page/index_2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_2_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_n('landing-comp')
_rz(z,oH,'option',1,e,s,gg)
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_2.wxml'] = [$gwx66_XC_2, './pages/marketing/dd_farm/landing_page/index_2.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_2.wxml'] = $gwx66_XC_2( './pages/marketing/dd_farm/landing_page/index_2.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/landing_page/index_2";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/landing_page/index_2.js";define("pages/marketing/dd_farm/landing_page/index_2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/page.js").JDPage)({data:{option:null},onLoad:function(t){this.setData({option:t})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/dd_farm/landing_page/index_2.js'});require("pages/marketing/dd_farm/landing_page/index_2.js");$gwx66_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_3 || [];
function gz$gwx66_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_3=true;
var x=['./pages/marketing/dd_farm/landing_page/index_3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_3_1()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
var lK=_n('landing-comp')
_rz(z,lK,'option',1,e,s,gg)
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_page/index_3.wxml'] = [$gwx66_XC_3, './pages/marketing/dd_farm/landing_page/index_3.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_page/index_3.wxml'] = $gwx66_XC_3( './pages/marketing/dd_farm/landing_page/index_3.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/landing_page/index_3";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/landing_page/index_3.js";define("pages/marketing/dd_farm/landing_page/index_3.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/page.js").JDPage)({data:{option:null},onLoad:function(t){this.setData({option:t})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/dd_farm/landing_page/index_3.js'});require("pages/marketing/dd_farm/landing_page/index_3.js");$gwx66_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_4 || [];
function gz$gwx66_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_4=true;
var x=['./pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'] = [$gwx66_XC_4, './pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml'] = $gwx66_XC_4( './pages/marketing/dd_farm/sign_page/components/error/error-content/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/error/error-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/error/error-content/index.js";define("pages/marketing/dd_farm/sign_page/components/error/error-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{option:{type:Object,value:{}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/error/error-content/index.js'});require("pages/marketing/dd_farm/sign_page/components/error/error-content/index.js");$gwx66_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_5 || [];
function gz$gwx66_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'==='],[[7],[3,'subCode']],[1,1603]],[[7],[3,'nullErrorOption']],[[7],[3,'errorErrorOption']]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_5=true;
var x=['./pages/marketing/dd_farm/sign_page/components/error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_5_1()
var eN=_n('error-content')
_rz(z,eN,'option',0,e,s,gg)
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/index.wxml'] = [$gwx66_XC_5, './pages/marketing/dd_farm/sign_page/components/error/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/error/index.wxml'] = $gwx66_XC_5( './pages/marketing/dd_farm/sign_page/components/error/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/error/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/error/index.js";define("pages/marketing/dd_farm/sign_page/components/error/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../utils/JDReport"));new e.JDComponent({properties:{option:{type:Object,default:{}},subCode:{type:Number,default:-1}},data:{nullErrorOption:{title:"种植后才可签到领奖哦",desc:"未种植树或树已枯萎"},errorErrorOption:{title:"活动迷路啦",desc:"去看看其他玩法吧"}},lifetimes:{ready:function(){t.default.exposure({eid:"WsNongchang_Qiandao_FengkongExpo",eparam:{type:1603===this.data.subCode?"1":"2"}})},detached:function(){}},pageLifetimes:{},methods:{onRetry:function(){var e=this.data.option.jumpUrl;t.default.click({eid:"WsNongchang_Qiandao_DoudiButtomClick",eparam:{type:1603===this.data.subCode?"1":"2",url:e||"-100"}}),e?this.$goto(e):getCurrentPages().length>1?wx.navigateBack({delta:1}):this.$goto("/pages/index/index")}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/error/index.js'});require("pages/marketing/dd_farm/sign_page/components/error/index.js");$gwx66_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_6 || [];
function gz$gwx66_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapItem'])
Z([3,'feed-item'])
Z([[2,'+'],[1,'feed-item-'],[[6],[[7],[3,'item']],[3,'idx']]])
Z([3,'feed-price'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'purchasePrice']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'purchasePrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_6=true;
var x=['./pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_6_1()
var oP=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',3,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,4,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,5,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'] = [$gwx66_XC_6, './pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml'] = $gwx66_XC_6( './pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.js";define("pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/JDReport"));new e.JDComponent({properties:{item:{type:Object,value:{}}},lifetimes:{ready:function(){this.createIntersectionObserver()},detached:function(){this.observer&&this.observer.disconnect()}},data:{defaultImg:"https://img12.360buyimg.com/imagetools/jfs/t1/165516/31/42506/9867/65e03e93Facd6ee3e/d72f92816fbd9651.png",isExposed:!1},methods:{createIntersectionObserver:function(){var e=this,t="#feed-item-"+this.data.item.idx;this.observer=wx.createIntersectionObserver(this,{thresholds:[.5]}),this.observer.relativeToViewport().observe(t,function(t){t.intersectionRatio>=.5&&!e.data.isExposed&&(e.setData({isExposed:!0}),e.onExposure(),e.observer.disconnect())})},onTapItem:function(){var e=this.data.item;t.default.click({eid:"W_jdgwxcx_ddnewfarm_feedsClick",eparam:{skuid:e.skuId||"-100",sgid:this.data.item.productId||"-100"}}),this.$goto("/pages/gold/item/pages/detail/index",{sku:e.skuId})},onExposure:function(){t.default.exposure({eid:"W_jdgwxcx_ddnewfarm_feedsExpo",eparam:{skuid:this.data.item.skuId||"-100",sgid:this.data.item.productId||"-100"}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.js'});require("pages/marketing/dd_farm/sign_page/components/feeds/feeds_item/index.js");$gwx66_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_7 || [];
function gz$gwx66_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'feeds'])
Z([a,[3,'opacity: '],[[7],[3,'opacity']],[3,';']])
Z([3,'item'])
Z([[7],[3,'leftFeeds']])
Z([3,'index'])
Z([[7],[3,'item']])
Z(z[2])
Z([[7],[3,'rightFeeds']])
Z(z[4])
Z([[7],[3,'index']])
Z(z[5])
Z([[7],[3,'showTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_7=true;
var x=['./pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_7_1()
var oV=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_n('feed-item')
_rz(z,b3,'item',5,aZ,lY,gg)
_(t1,b3)
return t1
}
cW.wxXCkey=4
_2z(z,3,oX,e,s,gg,cW,'item','index','index')
var o4=_v()
_(oV,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'feed-item',['index',9,'item',1],[],f7,o6,gg)
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,7,x5,e,s,gg,o4,'item','index','index')
_(r,oV)
var hU=_v()
_(r,hU)
if(_oz(z,11,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = [$gwx66_XC_7, './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/feeds/index.wxml'] = $gwx66_XC_7( './pages/marketing/dd_farm/sign_page/components/feeds/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/feeds/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/feeds/index.js";define("pages/marketing/dd_farm/sign_page/components/feeds/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{feedsData:{type:Array,value:[],observer:function(t){this.distributeFeeds(t)}}},data:{leftFeeds:[],rightFeeds:[],opacity:0,showTips:!1},methods:{distributeFeeds:function(t){var e=this,i=[],s=[];t.forEach(function(t,e){e%2==0?(t.idx=e,i.push(t)):s.push(t)}),this.setData({leftFeeds:i,rightFeeds:s,showTips:0!==i.length&&0!==s.length},function(){e.fadeIn()})},fadeIn:function(){var t=wx.createAnimation({duration:500,timingFunction:"ease"});t.opacity(1).step(),this.setData({opacity:t.export()})},gotoItem:function(t){this.$emit("gotoItem",t)}},lifetimes:{attached:function(){this.setData({opacity:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/feeds/index.js'});require("pages/marketing/dd_farm/sign_page/components/feeds/index.js");$gwx66_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_8 || [];
function gz$gwx66_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'farm_game_one_btn'])
Z([[7],[3,'unSignText']])
Z([[7],[3,'signText']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_8=true;
var x=['./pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_8_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',1,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,2,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,3,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = [$gwx66_XC_8, './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml'] = $gwx66_XC_8( './pages/marketing/dd_farm/sign_page/components/gameOne/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/gameOne/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/gameOne/index.js";define("pages/marketing/dd_farm/sign_page/components/gameOne/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../../../../../bases/component"),i=require("../../../../../../common/fe_report/drasdk"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/behavior")),n=require("../../common/enum"),r=getApp();new e.JDComponent({behaviors:[a.default],data:{farmSignStatusEnum:n.FarmSignStatusEnum,farmRewardStatusEnum:n.FarmRewardStatusEnum,isShow:!1,listPadding:"0rpx",lastFarmSignDailyList:[],scheduleText:"",unSignText:"",signText:"",schedule:"100%",completeTodaySign:!1},lifetimes:{ready:function(){},detached:function(){}},methods:{selfInit:function(){var e=this.data,a=e.mainData,r=e.farmSignStatusEnum,s=e.completeTodaySign,g={isShow:!1,listPadding:"0rpx",lastFarmSignDailyList:[],scheduleText:"",unSignText:"",signText:"",schedule:"100%",completeTodaySign:!1};try{if((0,i.draCustomInitReport)({opId:3}),!this.behaviorCheckMainData(a))throw Error("参数解析异常");if(g.isShow=!0,a.farmSignDailyList.length<6?g.listPadding="0rpx 63rpx":6===a.farmSignDailyList.length?g.listPadding="0rpx 38rpx":g.listPadding="0rpx",g.lastFarmSignDailyList=a.farmSignDailyList.slice(0,-1),a.currentSignStatus==r.UnSign)a.currentSignDay===a.signDays?(g.unSignText="领取已收集的水滴",g.scheduleText="您已集齐"+(a.collectAwardNum||0)+"g水滴，快去领取吧"):(g.unSignText="签到收集水滴",g.scheduleText="第"+a.signDays+"天领集齐的"+(a.totalAwardNum||0)+"g水滴，中断会清空进度哦");else if(a.currentSignDay===a.signDays){var o=a.farmSignDailyList[a.signDays-1].rewardStatus;o===n.FarmRewardStatusEnum.Fail?g.signText="已抢光，来晚了哦":o===n.FarmRewardStatusEnum.Going?g.signText="发放中，明天继续哦":g.signText="已领取，明天继续哦",g.scheduleText="明天可开启新的签到奖品哦~"}else a.signDays-a.currentSignDay==1?(g.signText="记得明天来领哦",g.scheduleText="您已集齐"+(a.collectAwardNum||0)+"g水滴，明天就能领取啦~"):(g.signText="已签"+a.currentSignDay+"天，明天继续",g.scheduleText="第"+a.signDays+"天领集齐的"+(a.totalAwardNum||0)+"g水滴，中断会清空进度哦");var l=1/(g.lastFarmSignDailyList.length-1)*(a.currentSignStatus+a.currentSignDay-1)*100;l=l>100?100:l,g.schedule=l<100?100-l+"%":"50rpx",s&&(this.collection(),g.completeTodaySign=!1)}catch(e){g.isShow=!1;var u={scene:1,itemId:a.itemId,signDays:a.signDays,currentSignDay:a.currentSignDay,farmSignDailyList:a.farmSignDailyList?a.farmSignDailyList.length:"-1",message:e&&e.message};(0,i.draCustomErrorReport)(t({opId:3},u))}this.behaviorInitReport(),this.setData(g)},selfSignSuccessCallback:function(){this.setData({completeTodaySign:!0})},collection:function(){try{var t=this,e=t.data.mainData;wx.createSelectorQuery().in(t).select(".farm_game_one_list_item"+e.currentSignDay).boundingClientRect(function(t){t&&(console.log("这里啊",t),r.event.emit("dd_farm_sign_page_game_one_animation",{x:t.left,width:t.width,y:t.top,height:t.height}))}).exec()}catch(t){(0,i.draCustomErrorReport)({opId:3,message:"动画执行异常"}),console.log("动画执行异常")}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/gameOne/index.js'});require("pages/marketing/dd_farm/sign_page/components/gameOne/index.js");$gwx66_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_9 || [];
function gz$gwx66_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'farm_game_two'])
Z([[2,'>'],[[6],[[7],[3,'firstList']],[3,'length']],[1,0]])
Z([[7],[3,'secondList']])
Z([3,'currentSignDay'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'mainData']],[3,'signDays']],[1,7]],[[2,'==='],[[6],[[7],[3,'mainData']],[3,'signDays']],[[6],[[7],[3,'item']],[3,'currentSignDay']]]])
Z([3,'farm_game_two_btn'])
Z([[7],[3,'unSignText']])
Z([[7],[3,'signText']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_9=true;
var x=['./pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_9_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',1,e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,2,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
if(_oz(z,5,hMB,cLB,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
return oNB
}
oJB.wxXCkey=2
_2z(z,3,fKB,e,s,gg,oJB,'item','index','currentSignDay')
var lQB=_n('view')
_rz(z,lQB,'class',6,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,7,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,8,e,s,gg)){tSB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
_(oHB,lQB)
xIB.wxXCkey=1
_(bGB,oHB)
}
bGB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'] = [$gwx66_XC_9, './pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml'] = $gwx66_XC_9( './pages/marketing/dd_farm/sign_page/components/gameTwo/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/gameTwo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/gameTwo/index.js";define("pages/marketing/dd_farm/sign_page/components/gameTwo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=Object.assign||function(i){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(i[a]=s[a])}return i},t=require("../../../../../../bases/component"),s=function(i){return i&&i.__esModule?i:{default:i}}(require("../../common/behavior")),a=require("../../common/enum"),e=require("../../../../../../common/fe_report/drasdk");new t.JDComponent({behaviors:[s.default],data:{farmSignStatusEnum:a.FarmSignStatusEnum,farmRewardStatusEnum:a.FarmRewardStatusEnum,isShow:!1,scheduleText:"",unSignText:"",signText:"",firstList:[],listPadding1:"0rpx",secondList:[],listPadding2:"0rpx",completeLastdaySign:!1},lifetimes:{ready:function(){},detached:function(){this.clearTimer()}},methods:{selfInit:function(){var t=this,s=this.data,n=s.mainData,r=s.completeLastdaySign,l={isShow:!1,listPadding1:"0rpx",listPadding2:"0rpx",scheduleText:"",unSignText:"",signText:"",firstList:[],secondList:[]};try{if((0,e.draCustomInitReport)({opId:3}),!this.behaviorCheckMainData(n))throw Error("参数解析异常");if(l.isShow=!0,n.farmSignDailyList.length<4?l.secondList=n.farmSignDailyList.slice(0):4===n.farmSignDailyList.length?(l.listPadding1="0 40rpx",l.listPadding2="0 40rpx",l.firstList=n.farmSignDailyList.slice(0,2),l.secondList=n.farmSignDailyList.slice(2)):5===n.farmSignDailyList.length?(l.listPadding1="0 40rpx 0 0rpx",l.listPadding2="0 74rpx",l.firstList=n.farmSignDailyList.slice(0,3),l.secondList=n.farmSignDailyList.slice(3)):6===n.farmSignDailyList.length?(l.listPadding1="0 40rpx 0 8rpx",l.listPadding2="0 40rpx 0 8rpx",l.firstList=n.farmSignDailyList.slice(0,3),l.secondList=n.farmSignDailyList.slice(3)):(l.listPadding1="0rpx",l.listPadding2="0rpx",l.firstList=n.farmSignDailyList.slice(0,4),l.secondList=n.farmSignDailyList.slice(4)),l.scheduleText="签到"+n.signDays+"天最高可得"+(n.totalAwardNum||0)+"g水滴",n.currentSignStatus==a.FarmSignStatusEnum.UnSign)l.unSignText="签到领水滴";else if(n.currentSignDay===n.signDays){var g=n.farmSignDailyList[n.signDays-1].rewardStatus;g===a.FarmRewardStatusEnum.Fail?l.signText="已抢光，来晚了哦":g===a.FarmRewardStatusEnum.Going?l.signText="发放中，明天继续哦":l.signText="已领取，明天继续哦"}else l.signText="已签"+n.currentSignDay+"天，离大奖又近一步"}catch(t){l.isShow=!1;var m={scene:0,itemId:n.itemId,signDays:n.signDays,currentSignDay:n.currentSignDay,farmSignDailyList:n.farmSignDailyList?n.farmSignDailyList.length:"-1",message:t&&t.message};(0,e.draCustomErrorReport)(i({opId:3},m))}this.behaviorInitReport(),this.setData(l),r&&(this.clearTimer(),this.$timer=setTimeout(function(){t.setData({completeLastdaySign:!1})},5e3))},selfSignSuccessCallback:function(){this.setData({completeLastdaySign:!0})},clearTimer:function(){this.$timer&&(clearTimeout(this.$timer),this.$timer=null)}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/gameTwo/index.js'});require("pages/marketing/dd_farm/sign_page/components/gameTwo/index.js");$gwx66_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_10 || [];
function gz$gwx66_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([a,[3,'drawer '],[[2,'?:'],[[7],[3,'isOpen']],[1,'drawer-open'],[1,'']]])
Z([[7],[3,'initDone']])
Z([[7],[3,'allowScroll']])
Z([3,'drawer-content'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'errorOption']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_10=true;
var x=['./pages/marketing/dd_farm/sign_page/components/record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_10_1()
var bUB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,2,e,s,gg)){oVB.wxVkey=1
var xWB=_mz(z,'scroll-view',['scrollY',-1,'catchtouchmove',3,'class',1],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,5,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(xWB,fYB)
if(_oz(z,6,e,s,gg)){fYB.wxVkey=1
var cZB=_n('error-content')
_rz(z,cZB,'option',7,e,s,gg)
_(fYB,cZB)
}
oXB.wxXCkey=1
fYB.wxXCkey=1
fYB.wxXCkey=3
_(oVB,xWB)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/components/record/index.wxml'] = [$gwx66_XC_10, './pages/marketing/dd_farm/sign_page/components/record/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/components/record/index.wxml'] = $gwx66_XC_10( './pages/marketing/dd_farm/sign_page/components/record/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/components/record/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/components/record/index.js";define("pages/marketing/dd_farm/sign_page/components/record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),t=require("../../api/service"),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../utils/JDReport"));new e.JDComponent({properties:{option:{type:Object,default:{}},isOpen:{type:Boolean,default:!1,observer:function(e){e&&this.init()}}},data:{list:[],initDone:!1,errorOption:{title:"记录空空如也～",desc:"快去签到吧"}},lifetimes:{ready:function(){i.default.exposure({eid:"WsNongchang_Qiandao_SignRecordTcExpo"})},detached:function(){}},pageLifetimes:{},methods:{init:function(){var e=this;(0,t.queryFarmSignRewardList)().then(function(t){0==t.subCode&&Array.isArray(t.data)?e.setData({list:t.data,initDone:!0}):e.setData({list:[],initDone:!0})}).catch(function(t){console.log("err",t),e.setData({list:[],initDone:!0})})},openDrawer:function(){this.setData({isOpen:!0})},closeDrawer:function(){this.setData({isOpen:!1,initDone:!1})},preventTouchMove:function(){return!1},allowScroll:function(){return!0}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/components/record/index.js'});require("pages/marketing/dd_farm/sign_page/components/record/index.js");$gwx66_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_11 || [];
function gz$gwx66_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isError']]],[[2,'==='],[[7],[3,'subCode']],[1,0]]])
Z([3,'dd-sign-main-view'])
Z([a,[3,'margin-top: '],[[7],[3,'safeTop']],[3,'px;']])
Z([3,'dd-sign-head'])
Z([[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]])
Z(z[8])
Z(z[8])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]],[[6],[[7],[3,'mainData']],[3,'totalAwardNum']]])
Z([[2,'==='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,1]])
Z([[7],[3,'mainData']])
Z([[7],[3,'pageOption']])
Z([[2,'==='],[[6],[[7],[3,'mainData']],[3,'sendType']],[1,0]])
Z(z[14])
Z(z[15])
Z([[7],[3,'isError']])
Z([[7],[3,'glbConfig']])
Z([[7],[3,'subCode']])
Z([[7],[3,'isRecordOpen']])
Z([[7],[3,'initDone']])
Z([[7],[3,'feeds']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_11=true;
var x=['./pages/marketing/dd_farm/sign_page/index.wxml','/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_11_1()
var o2B=e_[x[0]].i
_ai(o2B,x[1],e_,x[0],2,2)
var a6B=_v()
_(r,a6B)
var t7B=_oz(z,1,e,s,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],3,14)
var o0B=_mz(z,'nav-bar',['bindgetnavinfo',2,'navBarData',1],[],e,s,gg)
_(r,o0B)
var c3B=_v()
_(r,c3B)
if(_oz(z,4,e,s,gg)){c3B.wxVkey=1
var xAC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',7,e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,8,e,s,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,9,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,10,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(fCC,cGC)
if(_oz(z,11,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(fCC,oHC)
if(_oz(z,12,e,s,gg)){oHC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,13,e,s,gg)){oBC.wxVkey=1
var lIC=_mz(z,'game-one',['mainData',14,'pageOption',1],[],e,s,gg)
_(oBC,lIC)
}
else if(_oz(z,16,e,s,gg)){oBC.wxVkey=2
var aJC=_mz(z,'game-two',['mainData',17,'pageOption',1],[],e,s,gg)
_(oBC,aJC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
oBC.wxXCkey=3
_(c3B,xAC)
}
var o4B=_v()
_(r,o4B)
if(_oz(z,19,e,s,gg)){o4B.wxVkey=1
var tKC=_mz(z,'error',['option',20,'subCode',1],[],e,s,gg)
_(o4B,tKC)
}
var eLC=_n('sign-record')
_rz(z,eLC,'isOpen',22,e,s,gg)
_(r,eLC)
var l5B=_v()
_(r,l5B)
if(_oz(z,23,e,s,gg)){l5B.wxVkey=1
var bMC=_n('feeds')
_rz(z,bMC,'feedsData',24,e,s,gg)
_(l5B,bMC)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
o4B.wxXCkey=1
o4B.wxXCkey=3
l5B.wxXCkey=1
l5B.wxXCkey=3
o2B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/sign_page/index.wxml'] = [$gwx66_XC_11, './pages/marketing/dd_farm/sign_page/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/sign_page/index.wxml'] = $gwx66_XC_11( './pages/marketing/dd_farm/sign_page/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/sign_page/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/sign_page/index.js";define("pages/marketing/dd_farm/sign_page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/page"),e=require("../../../../common/login/login"),a=require("./api/service"),o=require("../../../../common/fe_report/drasdk"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("./utils/JDReport"));new t.JDPage({data:{navBarData:{pageKey:"ddfarm_sign",isShowCapsule:!0,isCustom:!1,title:"东东农场"},navHeight:0,drops:[],safeTop:0,mainData:{},feeds:[],isRecordOpen:!1,isError:!1,initDone:!1,glbConfig:{rule_link:"https://m.jd.com",jumpUrl:"https://m.jd.com",null_btnText:"去农场种植",error_btnText:"去看看其他玩法吧"},pageOption:{},subCode:-1},onLoad:function(t){wx.hideShareMenu&&wx.hideShareMenu(),this.sysInfo=getApp().systemInfo,this.log("[dd farm] onLoad",t,this.sysInfo);var e=/ios/i.test(this.sysInfo.system)?44:46,a=this.sysInfo.statusBarHeight+e;this.data.safeTop=a,this.data.pageOption=t,this.setData({safeTop:a,pageOption:t}),this.initDrops(),this.initGlbConfig(),this.fetchFeeds(),getApp().event.on("dd_farm_sign_page_init",this.initData),getApp().event.on("dd_farm_sign_page_login",this.login),getApp().event.on("dd_farm_sign_page_game_one_animation",this.collection)},onShow:function(){this.log("[dd farm] onShow"),i.default.pv(),this.initData(!0)},onHide:function(){this.log("[dd farm] onHide")},onUnload:function(){this.log("[dd farm] onUnload"),getApp().event.off("dd_farm_sign_page_init",this.initData),getApp().event.off("dd_farm_sign_page_login",this.login),getApp().event.off("dd_farm_sign_page_game_one_animation",this.collection)},setNavInfo:function(t){var e=t.detail,a=e.navHeight,o=e.statusBarHeight;this.setData({navHeight:o+a})},collection:function(t){var e=this;this.log("[dd farm] collection",t,this.data.navHeight),this.animateDrops(t.x+t.width/4,t.y+1*t.height/6,function(){e.log("水滴动画结束回调")})},initData:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.fetchMainData(t)},fetchMainData:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];(0,a.queryFarmSignList)().then(function(a){0===a.subCode?(t.data.mainData=a.data,t.setData({mainData:a.data,initDone:!0,subCode:0}),e&&i.default.exposure({eid:"WsNongchang_Qiandao_ViewExpo",eparam:{touchstone_expids:t.data.mainData.burriedExpLabel?[t.data.mainData.burriedExpLabel]:"-100",userSignScene:t.data.mainData.sendType,page_from:t.data.pageOption.source||"-100"}})):102===a.subCode?t.login():(t.setData({isError:!0,initDone:!0,subCode:a.subCode}),1603!==a.subCode&&(0,o.draCustomErrorReport)({opId:2,subCode:a.subCode,code:a.code,res:a}))}).catch(function(e){t.setData({isError:!0,initDone:!0,subCode:-2}),(0,o.draCustomErrorReport)({opId:2,code:-1,error:e})})},initGlbConfig:function(){var t=this;(0,o.draCustomInitReport)({opId:9}),(0,a.getGlbConfig)("vjmogsNb").then(function(e){t.log("[dd farm] getGlbConfig",e),e.data&&e.data[0]?t.setData({glbConfig:e.data[0]}):(0,o.draCustomErrorReport)({opId:9,code:-1,res:e})}).catch(function(e){t.log("[dd farm] getGlbConfig",e),(0,o.draCustomErrorReport)({opId:9,code:-1})})},login:function(){var t=this;(0,o.draCustomInitReport)({opId:11}),(0,e.doLogin)({mode:"forced",isNeedOfficialPin:!0,navigateType:"navigateTo",navBackType:"navigateBack"}).then(function(){t.log("[dd farm] login forced success"),t.fetchMainData()}).catch(function(t){(0,o.draCustomErrorReport)({opId:11,code:-1,error:t})})},initDrops:function(){this.data.drops=Array.from({length:5},function(t,e){return{id:e,animation:null}}),this.setData({drops:this.data.drops})},animateDrops:function(t,e,a){var i=this;this.dropsTimer||((0,o.draCustomInitReport)({opId:12}),wx.createSelectorQuery().select(".dd-sign-total").boundingClientRect(function(n){if(n){var r=n.left+n.width/2,s=n.top+n.height/2;i.log("[dd farm] total dom",r,s),i.data.drops.map(function(a,o){var i=wx.createAnimation({duration:1e3,timingFunction:"ease-in",delay:80*o});i.left(t+"px").top(e+"px").opacity(1).scale(1).step({duration:0}).left(r+"px").top(s+"px").scale(.1).opacity(0).step(),a.animation=i.export()}),i.setData({drops:i.data.drops}),i.dropsTimer=i.$setTimeout(function(){i.$clearTimeout(i.dropsTimer),i.dropsTimer=null,i.setData({drops:[]},function(){i.initDrops()}),a&&a()},1e3)}else(0,o.draCustomErrorReport)({opId:12,code:-1,res:n})}).exec())},fetchFeeds:function(){var t=this;(0,o.draCustomInitReport)({opId:10}),(0,a.queryFarmFeeds)().then(function(e){0===e.subCode&&(t.setData({feeds:e.data||[]}),e.data&&0==e.data.length&&(0,o.draCustomErrorReport)({opId:10,code:e.code,subCode:e.subCode,res:e}))}).catch(function(e){t.setData({feeds:[]}),(0,o.draCustomErrorReport)({opId:10,code:-1,error:e})})},openRecord:function(){i.default.click({eid:"WsNongchang_Qiandao_SignRecordClick",eparam:{userSignScene:this.getUserSignScene()}}),this.setData({isRecordOpen:!0})},openRule:function(){i.default.click({eid:"WsNongchang_Qiandao_SignRuleClick",eparam:{userSignScene:this.getUserSignScene(),url:this.data.mainData.ruleUrl||-100}}),this.$goto(this.data.mainData.ruleUrl)},getUserSignScene:function(){return 1===this.data.mainData.sendType?"1":0===this.data.mainData.sendType?"0":"-100"},log:function(){if(this.sysInfo.enableDebug){var t;(t=console).log.apply(t,arguments)}}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/dd_farm/sign_page/index.js'});require("pages/marketing/dd_farm/sign_page/index.js");