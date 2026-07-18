var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['package/addr-add/addr-add.json'] = {"navigationBarTitleText":"编辑收货地址","disableScroll":true,"usingComponents":{"select-phone-prefix":"../preview/select-phone-prefix/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/brand-newer-coupon/components/coupon-item/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/brand-newer-coupon/components/coupon/index.json'] = {"component":true,"usingComponents":{"coupon-item":"../coupon-item/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/brand-newer-coupon/components/register-modal/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/brand-newer-coupon/index.json'] = {"component":true,"usingComponents":{"nav-bar":"../../components/nav-bar/index","coupon-content":"./components/coupon/index","register-modal":"./components/register-modal/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"navigationStyle":"custom"};
		__wxAppCode__['package/channel-search/channel-search.json'] = {"navigationBarTitleText":"搜索","disableScroll":true,"navigationStyle":"custom","usingComponents":{"nav-bar":"../nav-bar/index","location":"../../components/location/location","flash-button":"../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashButton/index","flash-price":"../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashPrice/index","mach-custom-container":"../../components/mach-container/index","sort-filter-bar":"./components/sort-filter-bar/index","pop-window":"./components/pop-window/index","discount-info":"../../components/discount-info/discount-info","view-more-login-bar":"./components/view-more-login-bar/view-more-login-bar","page-header-style":"./components/page-header-style/index","lazyload-image":"../../components/lazyload-image/lazyload-image","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/channel-search/components/page-header-style/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/channel-search/components/pop-window/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/channel-search/components/sort-filter-bar/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/channel-search/components/view-more-login-bar/view-more-login-bar.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/get-coupons-details-popup/get-coupons-details-popup.json'] = {"component":true,"usingComponents":{"toast":"../../components/toast/toast","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/activities-item/activities-item.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/bottom-modal/bottom-modal.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/coupons-item/coupons-item.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/drug-explain/drug-explain.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/goods-details-images/goods-details-images.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/goods-details.json'] = {"disableScroll":true,"backgroundColor":"#ffffff","navigationStyle":"custom","usingComponents":{"sg-custom-nav":"../../components/sg-custom-nav/sg-custom-nav","loop-images":"./loop-images/loop-images","get-coupons-details-popup":"../get-coupons-details-popup/get-coupons-details-popup","activity-banner":"../../components/activity-banner/activity-banner","coupons-item":"./coupons-item/coupons-item","activities-item":"./activities-item/activities-item","goods-properties":"./goods-properties/goods-properties","goods-properties-drug":"./goods-properties-drug/goods-properties-drug","price-description":"./price-description/price-description","price-description-pop":"./price-description-pop/price-description-pop","goods-details-images":"./goods-details-images/goods-details-images","food-count-unit":"../../components/food-count-unit/food-count-unit","modal-food":"../../components/modal-food/modal-food","nonsale":"../../components/modal-nonsale/nonsale","share-canvas":"../../components/share-canvas/index","guide-collection":"../../components/guide-collection/guide-collection","bottom-modal":"./bottom-modal/bottom-modal","cart":"../../components/cart/cart-ui/cart","msg-box":"../../components/msg-box/msg-box","flash-price":"../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashPrice/index","unify-price":"../../components/unify-price/unify-price","drug-explain":"./drug-explain/drug-explain","async-pop-group-a-dialog":"../../sub-async-components-package/async-components/pop-group-a-dialog/index","async-pop-group-a-face2face":"../../sub-async-components-package/async-components/pop-group-a-face2face/index","async-pop-group-a-poster":"../../sub-async-components-package/async-components/pop-group-a-poster/index","async-share-canvas-2":"../../sub-async-components-package/async-components/share-canvas-2/index","async-restaurant-and-goods-detail-share-coupon-packet":"../../sub-async-components-package/async-components/restaurant-and-goods-detail-share-coupon-packet/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"async-pop-group-a-dialog":"view","async-pop-group-a-face2face":"view","async-pop-group-a-poster":"view","async-share-canvas-2":"view","async-restaurant-and-goods-detail-share-coupon-packet":"view"}};
		__wxAppCode__['package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/goods-properties/goods-properties.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/loop-images/loop-images.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/price-description-pop/price-description-pop.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details-dynamic/price-description/price-description.json'] = {"component":true,"useComponents":{},"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/goods-details/goods-details.json'] = {"backgroundColor":"#ffffff","usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/nav-bar/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/order-info/components/activity-pop/index.json'] = {"component":true,"usingComponents":{"toast":"../../../../components/toast/toast","mach-custom-container":"../../../../components/mach-container/index","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/order-info/components/drug-recommend-module/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/order-info/order-info-map.json'] = {"navigationBarTitleText":"订单详情","disableScroll":true,"backgroundColor":"#F4F4F4","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#F4F4F4","usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/order-info/order-info.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"backgroundColor":"#F4F4F4","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#F4F4F4","backgroundTextStyle":"dark","usingComponents":{"guide-collection":"../../components/guide-collection/guide-collection","score":"../../components/score/score","mach-custom-container":"../../components/mach-container/index","pack-fee-rule":"../pack-fee-rule/index","picker-custom":"../../drug-components/picker-custom/index","drug-recommend-module":"./components/drug-recommend-module/index","activity-pop":"./components/activity-pop/index","async-dialog-common":"../../sub-drug-inner/component/dialog-common/index","async-drug-logistics":"../../sub-drug-inner/component/drug-logistics/drug-logistics","async-inquiry-sell":"../../sub-drug-inner/component/inquiry-sell/inquiry-sell","async-drug-medicare-dialog":"../../sub-drug-inner/component/drug-medicare-dialog/index","basic-price":"../../components/basic-price/basic-price","async-receipt-code":"../../sub-drug-inner/component/receipt-code/index","async-split-order-dialog":"../../sub_medicine_pages/medicine/msc-components/async/wmp/split-order-dialog/index","async-beta-health-member-modal":"../../sub_medicine_pages/medicine/msc-components/async/wmp/beta-health-member-modal/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"async-dialog-common":"view","async-drug-logistics":"view","async-inquiry-sell":"view","async-drug-medicare-dialog":"view","async-receipt-code":"view","async-split-order-dialog":"view","async-beta-health-member-modal":"view"}};
		__wxAppCode__['package/other-pay/components/other-pay-skeleton/index.json'] = {"component":true,"disableScroll":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/other-pay/other-pay.json'] = {"disableScroll":true,"navigationBarTextStyle":"white","navigationBarBackgroundColor":"#333333","backgroundColor":"#F4F4F4","navigationBarTitleText":"代付详情","usingComponents":{"otherPaySkeleton":"./components/other-pay-skeleton/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/pack-fee-rule/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/caution.json'] = {"navigationBarTitleText":"添加备注","disableScroll":false,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/coupon-cash/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/discount-item/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-cross-border/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/atom-tag/index.json'] = {"component":true,"usingComponents":{"sub-tag":"../sub-tag/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/index.json'] = {"component":true,"usingComponents":{"text-tag":"./text-tag/index","image-tag":"./image-tag/index","line-tag":"./line-tag/index","long-text-tag":"./long-text-tag/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-dynamic-tag/index.json'] = {"component":true,"usingComponents":{"atom-tag":"./components/atom-tag/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/drug-medicare/index.json'] = {"component":true,"usingComponents":{"picker-custom":"../../../drug-components/picker-custom/index","toast":"../../../components/toast/toast","async-double-channel-payment":"../../../sub-drug-inner/component/double-channel-payment/index","modal":"/components/modal/modal","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"async-double-channel-payment":"view"}};
		__wxAppCode__['package/preview/flower-phone/flower-phone.json'] = {"component":true,"usingComponents":{"select-phone-prefix":"../select-phone-prefix/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/new-dialog/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/preview.json'] = {"navigationBarBackgroundColor":"#FFF","navigationBarTitleText":"提交订单","disableScroll":true,"usingComponents":{"flower-phone":"./flower-phone/flower-phone","tag":"./tag/tag","discount-item":"./discount-item/index","coupon-cash":"./coupon-cash/index","missing-foods-modal":"../../components/missing-foods-modal/index","lx-expose":"../../components/lx-expose/index","mach-custom-container":"../../components/mach-container/index","select-phone-prefix":"./select-phone-prefix/index","pack-fee-rule":"../pack-fee-rule/index","drug-medicare":"./drug-medicare/index","new-dialog":"./new-dialog/index","picker-custom":"../../drug-components/picker-custom/index","dynamic-tag":"./drug-dynamic-tag/index","text-html":"../../drug-components/text-html/index","drug-cross-border":"./drug-cross-border/index","promotion-detail":"./promotion-detail/index","basic-price":"../../components/basic-price/basic-price","flash-stepper":"../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashStepper/index","async-bottom-popup":"../../sub-drug-inner/component/bottom-popup/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"basic-price":"view","async-bottom-popup":"view"}};
		__wxAppCode__['package/preview/promotion-detail/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/select-phone-prefix/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/preview/tag/tag.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shop-inner-search/error-content/error-content.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shop-inner-search/guide-content/guide-content.json'] = {"component":true,"usingComponents":{"keyword-item":"./keyword-item/keyword-item","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shop-inner-search/guide-content/keyword-item/keyword-item.json'] = {"component":true,"usingComponents":{"flash-button":"../../../../npm/@sgfe/shangou_wxapp_components/dist/components/FlashButton/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shop-inner-search/shop-inner-search.json'] = {"navigationBarTitleText":"搜索","backgroundColor":"#FFFFFF","navigationStyle":"custom","usingComponents":{"nav-bar":"../nav-bar/index","spuItem":"../../components/spuItem/spuItem","modal-food":"../../components/modal-food/modal-food","nonsale":"../../components/modal-nonsale/nonsale","error-content":"./error-content/error-content","guide-content":"./guide-content/guide-content","cart":"../../components/cart/cart-ui/cart","msg-box":"../../components/msg-box/msg-box","view-more-login-bar":"../channel-search/components/view-more-login-bar/view-more-login-bar","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shopping-guide/components/coupon-modal/index.json'] = {"component":true,"usingComponents":{"sg-dynamic-tag":"../../../../components/sg-dynamic-tag/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shopping-guide/components/girdle/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shopping-guide/components/loop-images/loop-images.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['package/shopping-guide/index.json'] = {"component":true,"usingComponents":{"loop-images":"./components/loop-images/loop-images","girdle":"./components/girdle/index","coupon-modal":"./components/coupon-modal/index","food-count-unit":"../../components/food-count-unit/food-count-unit","cart":"../../components/cart/cart-ui/cart","modal-food":"../../components/modal-food/modal-food","nonsale":"../../components/modal-nonsale/nonsale","share-canvas":"../../components/share-canvas/index","sg-dynamic-tag":"../../components/sg-dynamic-tag/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./package/addr-add/addr-add.wxml"]=["./pages/base-template.wxml",];__WXML_DEP__["./package/brand-newer-coupon/components/coupon-item/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./package/brand-newer-coupon/components/register-modal/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./package/brand-newer-coupon/index.wxml"]=["./package/brand-newer-coupon/components/page-loading/index.wxml","./pages/base-template.wxml",];__WXML_DEP__["./package/channel-search/channel-search.wxml"]=["./package/channel-search/template/search-guide.wxml","./package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml","./package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml","./pages/base-template.wxml",];__WXML_DEP__["./package/channel-search/template/search-guide.wxml"]=["./package/channel-search/template/suggest-poi.wxml",];__WXML_DEP__["./package/get-coupons-details-popup/get-coupons-details-popup.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./package/goods-details-dynamic/goods-details.wxml"]=["./package/goods-details-dynamic/goods-details-occupied.wxml","./pages/base-template.wxml",];__WXML_DEP__["./package/order-info/components/activity-pop/index.wxml"]=["./pages/base-component/toast.wxml",];__WXML_DEP__["./package/order-info/components/order-map/order-map.wxml"]=["./package/order-info/components/prescription-progress/prescription-progress.wxml",];__WXML_DEP__["./package/order-info/order-info.wxml"]=["./package/order-info/components/order-map/order-map.wxml","./package/order-info/drug-recommend-more.wxml","./package/order-info/empty-picker.wxml","./package/order-info/share-activity/invitation-popup.wxml","./package/privacy_protection/privacy_protection.wxml","./pages/base-template.wxml",];__WXML_DEP__["./package/other-pay/other-pay.wxml"]=["./pages/base-template.wxml",];__WXML_DEP__["./package/preview/caution.wxml"]=["./pages/base-template.wxml",];__WXML_DEP__["./package/preview/coupon/coupon.wxml"]=["./package/preview/coupon/coupon-status-img.wxml",];__WXML_DEP__["./package/preview/picker/coupon.wxml"]=["./package/preview/coupon/coupon.wxml","./package/preview/picker/coupon-title.wxml",];__WXML_DEP__["./package/preview/preview.wxml"]=["./package/preview/picker/address.wxml","./package/preview/picker/arrival-time/arrival-time.wxml","./package/preview/picker/coupon.wxml","./package/preview/picker/empty-picker.wxml","./package/preview/picker/option-picker.wxml","./package/preview/picker/poi-coupon.wxml","./package/preview/picker/shipping-coupon.wxml","./package/preview/privacy/privacy.wxml","./pages/base-template.wxml",];__WXML_DEP__["./package/shop-inner-search/shop-inner-search.wxml"]=["./pages/base-template.wxml",];__WXML_DEP__["./package/shopping-guide/index.wxml"]=["./package/shopping-guide/components/page-loading/index.wxml","./pages/base-template.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-loading'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-guide'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'hot']])
Z([[6],[[7],[3,'historyLabels']],[3,'length']])
Z([[2,'?:'],[[7],[3,'isDrug']],[[7],[3,'viewHistoryLabels']],[[7],[3,'historyLabels']]])
Z([[6],[[7],[3,'item']],[3,'label_name']])
Z([3,'onClickHot'])
Z([3,'search-suggest-card'])
Z([1,true])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label_type']],[1,12000]],[[2,'==='],[[6],[[7],[3,'item']],[3,'label_type']],[1,12003]]],[1,'https://p0.meituan.net/travelcube/d526cbebdceedc9026b46d016eb94a2a855.png'],[1,'']])
Z([3,'h56'])
Z(z[4])
Z([3,'weak'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'suggest']])
Z([3,'idx'])
Z([[7],[3,'suggest']])
Z([[7],[3,'idx']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z([3,'onClickSuggestShop'])
Z([3,'search-poi'])
Z([[6],[[7],[3,'item']],[3,'wm_poi_id']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'orign']])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z(z[9])
Z(z[21])
Z([3,'search-poi-info'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'delivery_type']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'wm_poi_discount']])
Z([[10],[[6],[[7],[3,'item']],[3,'wm_poi_business_status']]])
Z([3,'search-suggest-poi-status'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-header-noresult-full'])
Z([3,'noreslut-content'])
Z([[2,'>'],[[6],[[7],[3,'filter']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[6],[[7],[3,'item']],[3,'no_result_remind_context']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'item']],[3,'no_result_remind_context']]]],[[6],[[7],[3,'item']],[3,'explain_text']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'item']],[3,'no_result_remind_context']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'explain_text']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'item']],[3,'search_button']]]],[[6],[[7],[3,'item']],[3,'no_result_remind_additional_context']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'item']],[3,'search_button']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'no_result_remind_additional_context']]]])
Z(z[2])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'filter']],[3,'length']],[1,0]],[[6],[[7],[3,'item']],[3,'search_button']]],[[2,'==='],[[7],[3,'searchIntent']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-recommend-poi'])
Z([3,'onPoiClick'])
Z([a,[3,'recommend-root-view recommend_root_view_'],[[7],[3,'index']]])
Z([[7],[3,'item']])
Z([3,'recommend-poi-info-container'])
Z([3,'recommend-poi-status-wrapper'])
Z([[6],[[7],[3,'item']],[3,'closing_tips']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'closing_tips']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,2]]])
Z([3,'recommend-poi-info'])
Z([3,'info-part-three'])
Z([[6],[[7],[3,'item']],[3,'insurance_icon']])
Z([[6],[[7],[3,'item']],[3,'delivery_type_icon']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dynamicTags']],[[6],[[6],[[7],[3,'item']],[3,'dynamicTags']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'dynamicTags']])
Z([3,'460'])
Z([3,'margin-top: 12rpx'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'product_list']],[[6],[[6],[[7],[3,'item']],[3,'product_list']],[3,'length']]])
Z([3,'recommend-product-container'])
Z([a,[3,'width: '],[[2,'+'],[[2,'*'],[[6],[[6],[[7],[3,'item']],[3,'product_list']],[3,'length']],[1,228]],[[2,'?:'],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'product_list']],[3,'length']],[1,8]],[1,24],[1,0]]],[3,'rpx']])
Z([3,'productIndex'])
Z([3,'product'])
Z([[6],[[7],[3,'item']],[3,'product_list']])
Z([3,'onRecommendProductClick'])
Z([a,[3,'recommend-product recommend_product_'],z[2][2],[3,'_'],[[7],[3,'productIndex']]])
Z(z[3])
Z([[6],[[7],[3,'product']],[3,'scheme']])
Z([[7],[3,'product']])
Z(z[23][4])
Z([3,'id'])
Z([3,'product-price-container'])
Z([[6],[[7],[3,'product']],[3,'original_price']])
Z([[6],[[7],[3,'product']],[3,'price']])
Z([3,'f32'])
Z([[2,'?:'],[[6],[[7],[3,'product']],[3,'start_price_text']],[[2,'+'],[1,'/'],[[6],[[7],[3,'product']],[3,'start_price_text']]],[1,'']])
Z([[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'product_list']],[3,'length']],[1,8]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickMap'])
Z([3,'order-map'])
Z([3,'map'])
Z([[6],[[7],[3,'mapdata']],[3,'markers']])
Z([[6],[[7],[3,'mapdata']],[3,'latitude']])
Z([[6],[[7],[3,'mapdata']],[3,'longitude']])
Z(z[3])
Z([[6],[[7],[3,'mapdata']],[3,'scale']])
Z([[2,'&&'],[[7],[3,'rx_status_info_area']],[[6],[[7],[3,'rx_status_info_area']],[3,'main_title']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
function gz$gwx1_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_7)return __WXML_GLOBAL__.ops_cached.$gwx1_7
__WXML_GLOBAL__.ops_cached.$gwx1_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'map-tooltip'])
Z([[6],[[7],[3,'rx_status_info_area']],[3,'status_stream']])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([[6],[[7],[3,'rx_status_info_area']],[3,'sub_title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_7);return __WXML_GLOBAL__.ops_cached.$gwx1_7
}
function gz$gwx1_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_8)return __WXML_GLOBAL__.ops_cached.$gwx1_8
__WXML_GLOBAL__.ops_cached.$gwx1_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'drug-recommend-more'])
Z([[7],[3,'recommendMoreCards']])
Z([3,'index'])
Z([3,'onClickDrugMore'])
Z([a,[3,'more-item-wrapper drug-item-'],[[7],[3,'index']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'recommendMoreCards']],[3,'length']],[1,1]]],[1,'more-item-spec'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'wm_poi_id']])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([[6],[[7],[3,'item']],[3,'buyNowScheme']])
Z([[6],[[7],[3,'item']],[3,'sku_id']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z(z[4][2])
Z([[6],[[7],[3,'item']],[3,'upc_code']])
Z([3,'more-item-right'])
Z([3,'more-right-up'])
Z([3,'more-spu-title-wrapper'])
Z([[6],[[7],[3,'item']],[3,'lowPriceLabel']])
Z([[6],[[7],[3,'item']],[3,'fastLabel']])
Z([3,'more-price-left'])
Z([[6],[[7],[3,'item']],[3,'single_standard_price']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'hand_price_info']],[[6],[[6],[[7],[3,'item']],[3,'hand_price_info']],[3,'hand_activity_price']]])
Z([3,'more-poi-wrapper'])
Z([[6],[[7],[3,'item']],[3,'poiScore']])
Z([[6],[[7],[3,'item']],[3,'deliverTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_8);return __WXML_GLOBAL__.ops_cached.$gwx1_8
}
function gz$gwx1_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_9)return __WXML_GLOBAL__.ops_cached.$gwx1_9
__WXML_GLOBAL__.ops_cached.$gwx1_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-picker'])
Z([[7],[3,'pickerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_9);return __WXML_GLOBAL__.ops_cached.$gwx1_9
}
function gz$gwx1_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_10)return __WXML_GLOBAL__.ops_cached.$gwx1_10
__WXML_GLOBAL__.ops_cached.$gwx1_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_10);return __WXML_GLOBAL__.ops_cached.$gwx1_10
}
function gz$gwx1_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_11)return __WXML_GLOBAL__.ops_cached.$gwx1_11
__WXML_GLOBAL__.ops_cached.$gwx1_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-status-img'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_11);return __WXML_GLOBAL__.ops_cached.$gwx1_11
}
function gz$gwx1_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_12)return __WXML_GLOBAL__.ops_cached.$gwx1_12
__WXML_GLOBAL__.ops_cached.$gwx1_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'selected']],[[7],[3,'disabled']]],[1,''],[1,'onSelectCoupon']])
Z([a,[3,'coupon '],[[2,'?:'],[[7],[3,'disabled']],[1,'coupon-disabled'],[1,'']]])
Z([[6],[[7],[3,'coupon']],[3,'coupon_view_id']])
Z([[7],[3,'selected']])
Z([3,'coupon-top'])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'shipping_type']],[1,1]])
Z([3,'coupon-right'])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_type']],[1,1]])
Z([[6],[[7],[3,'coupon']],[3,'tail']])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_type']],[1,2]])
Z([[6],[[7],[3,'coupon']],[3,'use_all_limits_doc']])
Z([[2,'&&'],[[7],[3,'disabled']],[[7],[3,'requestReason']]])
Z([3,'onClickToggleReason'])
Z([3,'coupon-bottom'])
Z(z[3])
Z([[7],[3,'reasonKey']])
Z([3,'reason'])
Z([[7],[3,'reasons']])
Z([[7],[3,'index']])
Z(z[18])
Z([[8],'coupon',[[7],[3,'coupon']]])
Z([3,'coupon-status-img'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_12);return __WXML_GLOBAL__.ops_cached.$gwx1_12
}
function gz$gwx1_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_13)return __WXML_GLOBAL__.ops_cached.$gwx1_13
__WXML_GLOBAL__.ops_cached.$gwx1_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'picker-address'])
Z([[7],[3,'show']])
Z([3,'picker-scroll'])
Z([[2,'?:'],[[7],[3,'activeID']],[[2,'+'],[1,'address-'],[[7],[3,'activeID']]],[1,'']])
Z([3,'true'])
Z([[7],[3,'addresses']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'item']],[3,'bind_type']],[1,11]],[[2,'==='],[[6],[[7],[3,'item']],[3,'can_shipping']],[1,1]]])
Z([3,'onClickAddress'])
Z([3,'address-list-item'])
Z(z[6])
Z([a,[3,'address-'],z[6]])
Z([[2,'==='],[[7],[3,'activeID']],[[6],[[7],[3,'item']],[3,'id']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'phone_inter_code']],[[2,'!=='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'phone_inter_code']]]],[1,86]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'can_shipping']],[1,1]])
Z(z[5])
Z(z[6])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'bind_type']],[1,11]])
Z(z[13])
Z(z[5])
Z(z[6])
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'item']],[3,'bind_type']],[1,11]],[[2,'==='],[[6],[[7],[3,'item']],[3,'can_shipping']],[1,0]]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx1_13);return __WXML_GLOBAL__.ops_cached.$gwx1_13
}
function gz$gwx1_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_14)return __WXML_GLOBAL__.ops_cached.$gwx1_14
__WXML_GLOBAL__.ops_cached.$gwx1_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'arrival-time'])
Z([[7],[3,'show']])
Z([3,'arrival-time-right'])
Z([[2,'&&'],[[7],[3,'arrival_timelist']],[[2,'>'],[[6],[[7],[3,'arrival_timelist']],[3,'length']],[1,0]]])
Z([[7],[3,'arrival_timelist']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'dayIndex']],[[7],[3,'selectedDayIndex']]],[1,'arrival-time-active'],[1,'']])
Z([[7],[3,'scrollTop']])
Z([3,'1'])
Z(z[3])
Z(z[4])
Z([[7],[3,'index']])
Z([3,'onClickArrivalTimeItem'])
Z([a,[3,'arrival-time-item '],[[2,'?:'],[[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]],[1,'selected'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'status']],[1,'disabled'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[6],[[7],[3,'item']],[3,'unixtime']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]],[1,'arrival-time-active'],[1,'']])
Z([[2,'==='],[[7],[3,'unixtime']],[[6],[[7],[3,'item']],[3,'unixtime']]])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx1_14);return __WXML_GLOBAL__.ops_cached.$gwx1_14
}
function gz$gwx1_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_15)return __WXML_GLOBAL__.ops_cached.$gwx1_15
__WXML_GLOBAL__.ops_cached.$gwx1_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-title'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_15);return __WXML_GLOBAL__.ops_cached.$gwx1_15
}
function gz$gwx1_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_16)return __WXML_GLOBAL__.ops_cached.$gwx1_16
__WXML_GLOBAL__.ops_cached.$gwx1_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'picker-coupon'])
Z([[7],[3,'show']])
Z([3,'picker-content'])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'valid']],[[2,'>'],[[6],[[7],[3,'valid']],[3,'length']],[1,0]]],[[2,'&&'],[[7],[3,'invalid']],[[2,'>'],[[6],[[7],[3,'invalid']],[3,'length']],[1,0]]]],[[2,'&&'],[[7],[3,'expires']],[[2,'>'],[[6],[[7],[3,'expires']],[3,'length']],[1,0]]]])
Z([3,'picker-scroll'])
Z([3,'true'])
Z([[2,'&&'],[[7],[3,'valid']],[[2,'>'],[[6],[[7],[3,'valid']],[3,'length']],[1,0]]])
Z([[8],'text',[[2,'+'],[[2,'+'],[1,'可用优惠券（'],[[6],[[7],[3,'valid']],[3,'length']]],[1,'张）']]])
Z([3,'coupon-title'])
Z([3,'index'])
Z([[7],[3,'valid']])
Z([[6],[[7],[3,'item']],[3,'coupon_view_id']])
Z([[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'disabled',[1,false]]],[[8],'selected',[[2,'==='],[[7],[3,'activeID']],[[6],[[7],[3,'item']],[3,'coupon_view_id']]]]],[[8],'index',[[7],[3,'index']]]],[[8],'type',[1,'canuse']]])
Z([3,'coupon'])
Z([[2,'&&'],[[7],[3,'invalid']],[[2,'>'],[[6],[[7],[3,'invalid']],[3,'length']],[1,0]]])
Z([[8],'text',[[2,'+'],[[2,'+'],[1,'不可用优惠券（'],[[6],[[7],[3,'invalid']],[3,'length']]],[1,'张）']]])
Z(z[8])
Z(z[9])
Z([[7],[3,'invalid']])
Z(z[11])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'requestReason',[1,true]]],[[8],'reasons',[[6],[[7],[3,'disableReasons']],[[7],[3,'index']]]]],[[8],'reasonKey',[[7],[3,'index']]]],[[8],'disabled',[1,true]]],[[8],'index',[[7],[3,'index']]]],[[8],'type',[1,'cantuse']]])
Z(z[13])
Z([[2,'&&'],[[7],[3,'expires']],[[2,'>'],[[6],[[7],[3,'expires']],[3,'length']],[1,0]]])
Z([[8],'text',[[2,'+'],[[2,'+'],[1,'无效优惠券（'],[[7],[3,'expiresCount']]],[1,'张）']]])
Z(z[8])
Z(z[9])
Z([[7],[3,'expires']])
Z(z[11])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'item']]],[[8],'disabled',[1,true]]],[[8],'index',[[7],[3,'index']]]],[[8],'type',[1,'expire']]])
Z(z[13])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx1_16);return __WXML_GLOBAL__.ops_cached.$gwx1_16
}
function gz$gwx1_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_17)return __WXML_GLOBAL__.ops_cached.$gwx1_17
__WXML_GLOBAL__.ops_cached.$gwx1_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'empty-picker'])
Z([[7],[3,'pickerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_17);return __WXML_GLOBAL__.ops_cached.$gwx1_17
}
function gz$gwx1_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_18)return __WXML_GLOBAL__.ops_cached.$gwx1_18
__WXML_GLOBAL__.ops_cached.$gwx1_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'option-picker'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_18);return __WXML_GLOBAL__.ops_cached.$gwx1_18
}
function gz$gwx1_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_19)return __WXML_GLOBAL__.ops_cached.$gwx1_19
__WXML_GLOBAL__.ops_cached.$gwx1_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'picker-poi-coupon'])
Z([[7],[3,'show']])
Z([3,'picker-cash-content'])
Z([[2,'&&'],[[7],[3,'poiCouponList']],[[6],[[7],[3,'poiCouponList']],[3,'length']]])
Z([3,'picker-body picker-coupon'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'poiCouponList']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'poi_coupon_info_list']],[[6],[[6],[[7],[3,'item']],[3,'poi_coupon_info_list']],[3,'length']]])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'idx'])
Z([3,'couponItem'])
Z([[6],[[7],[3,'item']],[3,'poi_coupon_info_list']])
Z([[6],[[7],[3,'couponItem']],[3,'id']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'drugPoiCouponMatrixA']]],[[7],[3,'activeID']],[[12],[[7],[3,'getDrugActiveCouponId']],[[5],[[5],[[5],[[7],[3,'item']]],[[7],[3,'drugActiveProductCouponViewId']]],[[7],[3,'tempPoicouponViewId']]]]])
Z([3,'onSelectCashCoupon'])
Z([[7],[3,'buzLine']])
Z([[7],[3,'couponItem']])
Z([[6],[[7],[3,'item']],[3,'poi_coupon_valid']])
Z([[7],[3,'idx']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']],[1,4]]])
Z([[2,'&&'],[[7],[3,'openProductCouponMutil']],[[2,'==='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'poi_coupon_valid']]]],[1,3]]])
Z([1,1])
Z([3,'coupon-cash-result'])
Z([[7],[3,'bottom_tip']])
Z([3,'resutl-content'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']]],[[2,'!'],[[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']]]])
Z([3,'result-text'])
Z([[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']])
Z([[2,'&&'],[[6],[[7],[3,'poiHasSelected']],[3,'productCoupon']],[[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']]])
Z([[6],[[7],[3,'poiHasSelected']],[3,'poiCoupon']])
Z([[7],[3,'isIpx']])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_19);return __WXML_GLOBAL__.ops_cached.$gwx1_19
}
function gz$gwx1_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_20)return __WXML_GLOBAL__.ops_cached.$gwx1_20
__WXML_GLOBAL__.ops_cached.$gwx1_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'picker-shipping-coupon'])
Z([[7],[3,'show']])
Z([3,'picker-cash-content'])
Z([[2,'||'],[[6],[[7],[3,'valid']],[3,'length']],[[6],[[7],[3,'invalid']],[3,'length']]])
Z([3,'picker-body picker-coupon'])
Z([3,'picker-scroll cash-coupon-scroll'])
Z([3,'true'])
Z([[6],[[7],[3,'valid']],[3,'length']])
Z([3,'idx'])
Z([3,'couponItem'])
Z([[7],[3,'valid']])
Z([[6],[[7],[3,'couponItem']],[3,'id']])
Z([[7],[3,'activeID']])
Z([3,'handleShippingCouponAfterSelect'])
Z([[7],[3,'couponItem']])
Z([[7],[3,'idx']])
Z([1,2])
Z([[6],[[7],[3,'invalid']],[3,'length']])
Z(z[8])
Z(z[9])
Z([[7],[3,'invalid']])
Z(z[11])
Z([3,'onSelectShippingCoupon'])
Z(z[14])
Z(z[15])
Z([1,true])
Z(z[16])
Z([3,'coupon-cash-result'])
Z([3,'resutl-content'])
Z([[2,'||'],[[2,'!'],[[7],[3,'activeID']]],[[2,'==='],[[7],[3,'activeID']],[1,'0']]])
Z(z[12])
Z([[7],[3,'isIpx']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx1_20);return __WXML_GLOBAL__.ops_cached.$gwx1_20
}
function gz$gwx1_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_21)return __WXML_GLOBAL__.ops_cached.$gwx1_21
__WXML_GLOBAL__.ops_cached.$gwx1_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy-template'])
Z([[7],[3,'support']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_21);return __WXML_GLOBAL__.ops_cached.$gwx1_21
}
function gz$gwx1_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_22)return __WXML_GLOBAL__.ops_cached.$gwx1_22
__WXML_GLOBAL__.ops_cached.$gwx1_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privacy_protection'])
Z([[7],[3,'modalStatus']])
Z([3,'prohibitScroll'])
Z([3,'mask'])
Z([[7],[3,'main_tip']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'modalStatus']],[1,1]],[[2,'!=='],[[7],[3,'modalStatus']],[1,3]]])
Z([[7],[3,'inputPhoneStr']])
Z([[6],[[7],[3,'buttons']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_22);return __WXML_GLOBAL__.ops_cached.$gwx1_22
}
function gz$gwx1_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_23)return __WXML_GLOBAL__.ops_cached.$gwx1_23
__WXML_GLOBAL__.ops_cached.$gwx1_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-loading'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_23);return __WXML_GLOBAL__.ops_cached.$gwx1_23
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={"m_./package/get-coupons-details-popup/get-coupons-details-popup.wxml:getButtonStatus":np_0,"m_./package/preview/drug-dynamic-tag/index.wxml:module":np_1,"m_./package/preview/picker/poi-coupon.wxml:getDrugActiveCouponId":np_2,"m_./package/preview/preview.wxml:twoNum":np_3,"p_./package/shopping-guide/array.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./package/get-coupons-details-popup/get-coupons-details-popup.wxml']={};
f_['./package/get-coupons-details-popup/get-coupons-details-popup.wxml']['getButtonStatus'] =nv_require("m_./package/get-coupons-details-popup/get-coupons-details-popup.wxml:getButtonStatus");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_type,nv_status){var nv_text = '';switch(~~nv_status){case 0:nv_text = "领取";break;case 1:nv_text = "已领取";if (~~nv_type === 117 || ~~nv_type === 122 || ~~nv_type === 124 || ~~nv_type === 127 || ~~nv_type === 20021 || ~~nv_type === 20020){nv_text = "去使用"};break;case 4:nv_text = "已抢光";break;};return(nv_text)});return nv_module.nv_exports;}

f_['./package/goods-details-dynamic/goods-details.wxml']={};
f_['./package/goods-details-dynamic/goods-details.wxml']['utils'] =f_['./utils-wxs/isEmpty.wxs'] || nv_require("p_./utils-wxs/isEmpty.wxs");
f_['./package/goods-details-dynamic/goods-details.wxml']['utils']();

f_['./package/preview/drug-dynamic-tag/index.wxml']={};
f_['./package/preview/drug-dynamic-tag/index.wxml']['module'] =nv_require("m_./package/preview/drug-dynamic-tag/index.wxml:module");
function np_1(){var nv_module={nv_exports:{}};var nv_defaultAtomTagOptions = ({nv_click_expose_info:null,nv_click_url:'',nv_rule_id:0,nv_use_dynamic_height:false,nv_tag_height:'16',nv_use_specific_margin:false,nv_margin_bottom:'0',nv_use_dynamic_border_width:false,nv_border_width:'0',nv_border_color:'transparent',nv_corner_radius:['0','0','0','0'],nv_gradient_color:({nv_direction:0,nv_start_color:'transparent',nv_end_color:'transparent',}),nv_background_color:'transparent',nv_background_image:'',nv_background_url:'',nv_is_have_long_text:false,nv_system_type:'other',});var nv_defaultSubTagOptions = ({nv_text:'',nv_text_color:'#000000',nv_font_size:'11',nv_font_weight:'normal',nv_font_face:'sans-serif',nv_line_numbers:'0',nv_line_space:'normal',nv_url:'',nv_width:'0',nv_height:'0',nv_left_space:'0',nv_right_space:'0',nv_gradient_color:({nv_direction:0,nv_start_color:'transparent',nv_end_color:'transparent',}),nv_background_color:'transparent',nv_background_image:'',nv_background_url:'',nv_cap_inset:['0','0','0','0'],nv_horizontal_padding:'0',nv_vertical_padding:'0',nv_border_color:'transparent',nv_use_dynamic_border_width:'0',nv_border_width:'0',nv_corner_radius:['0','0','0','0'],nv_alignment:'0',nv_type:0,nv_category_id:0,nv_view_expose_info:null,nv_sub_tag_height:0,nv_sub_tag_line_height:0,});var nv_objectKeys = function nv_objectKeys(nv_obj){var nv_str = nv_JSON.nv_stringify(nv_obj);var nv_reg = nv_getRegExp('\x22([A-Za-z0-9_]+)\x22:|[{}]','g');var nv_keys = [];var nv_nested = 0;var nv_result = null;while((nv_result = nv_reg.nv_exec(nv_str)) !== null){var nv_match = nv_result[(0)];switch(nv_match){case '{':nv_nested++;break;case '}':nv_nested--;break;default:if (nv_nested === 1)nv_keys.nv_push(nv_result[(1)]);;break;}};return(nv_keys)};var nv_objectAssign = function nv_objectAssign(nv_a,nv_b){if (nv_b){var nv_keysArr = nv_objectKeys(nv_b);nv_keysArr.nv_forEach((function (nv_item){nv_a[((nt_2=(nv_item),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = nv_b[((nt_3=(nv_item),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))]}))};return(nv_a)};var nv_measureText = function nv_measureText(nv_text){arguments.nv_length=arguments.length;var nv_fontSize = arguments.nv_length > 1 && arguments[(1)] !== undefined ? arguments[(1)]:10;var nv_textArr = nv_text.nv_split('');var nv_width = 0;nv_textArr.nv_forEach((function (nv_item){if (nv_getRegExp('[A-Za-z0-9_]').nv_test(nv_item)){nv_width += 6.5} else if (nv_getRegExp('[0-9]').nv_test(nv_item)){nv_width += 5.5} else if (nv_getRegExp('\x5c.').nv_test(nv_item)){nv_width += 2.7} else if (nv_getRegExp('-').nv_test(nv_item)){nv_width += 3.25} else if (nv_getRegExp("[\x5cu4E00-\x5cu9FA5]").nv_test(nv_item)){nv_width += 10.5} else if (nv_getRegExp('\x5c(|\x5c)').nv_test(nv_item)){nv_width += 3.73} else if (nv_getRegExp('\x5cs').nv_test(nv_item)){nv_width += 2.5} else if (nv_getRegExp('%').nv_test(nv_item)){nv_width += 8} else {nv_width += 10}}));return(nv_width * nv_fontSize / 10)};var nv_getSubTagWidth = function nv_getSubTagWidth(nv_subTag,nv_systemType){var nv_subTagWidth = 0;var nv_subTagType = nv_subTag.nv_type || 0;if (nv_subTagType === 0 || nv_subTagType === 3){nv_subTagWidth = nv_measureText(nv_subTag.nv_text,nv_subTag.nv_font_size || 11,nv_systemType)} else {nv_subTagWidth = nv_subTag.nv_width ? +(nv_subTag.nv_width):0};nv_subTagWidth += nv_subTag.nv_left_space ? +(nv_subTag.nv_left_space):0;nv_subTagWidth += nv_subTag.nv_right_space ? +(nv_subTag.nv_right_space):0;nv_subTagWidth += nv_subTag.nv_horizontal_padding ? +(nv_subTag.nv_horizontal_padding) * 2:0;nv_subTagWidth += nv_subTag.nv_border_color ? 2:0;return(nv_subTagWidth)};var nv_getFormatTagData = function nv_getFormatTagData(nv_tagsInfo,nv_constraintWidth,nv_tagSpace,nv_systemType,nv_numberOfLines){var nv_formatTagData = [];var nv_lineTotalWidth = 0;var nv_lineTagsData = [];var nv_tagsListLength = nv_tagsInfo.nv_length;for(var nv_atomTagIndex = 0;nv_atomTagIndex < nv_tagsListLength;nv_atomTagIndex++){var nv_atomTag = nv_tagsInfo[((nt_6=(nv_atomTagIndex),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))];var nv_isFirst = nv_atomTagIndex === 0;nv_lineTotalWidth += nv_isFirst ? 0:nv_tagSpace;nv_lineTotalWidth += nv_atomTag.nv_border_color ? 2:0;var nv_lineAtomTagData = ({});nv_lineAtomTagData = nv_objectAssign(nv_lineAtomTagData,nv_atomTag);nv_lineAtomTagData = nv_objectAssign(nv_lineAtomTagData,({nv_sub_tags:[],}));var nv_lineSubTagData = [];if (nv_atomTag.nv_rule_id === 3){if (nv_lineTagsData.nv_length > 0){nv_formatTagData.nv_push(nv_lineTagsData)};nv_formatTagData.nv_push([nv_atomTag]);nv_lineTagsData = [];nv_lineTotalWidth = 0} else if (nv_atomTag.nv_rule_id === 1 || nv_atomTag.nv_rule_id === 2){var nv_subTags = nv_atomTag.nv_sub_tags;var nv_subTagsLength = nv_subTags.nv_length;for(var nv_subTagIndex = 0;nv_subTagIndex < nv_subTagsLength;nv_subTagIndex++){var nv_subTag = nv_subTags[((nt_7=(nv_subTagIndex),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))];var nv_subTagWidth = nv_getSubTagWidth(nv_subTag,nv_systemType);nv_subTag.nv_calculateWidth = nv_subTagWidth;if (nv_lineTotalWidth + nv_subTagWidth > nv_constraintWidth){var nv_newLineSubTagData = [];if (nv_atomTag.nv_rule_id === 2 && nv_subTagIndex === nv_subTagsLength - 1 && nv_subTagIndex >= 2 && nv_lineSubTagData.nv_length >= 2){var nv_preSubTag1 = nv_subTags[((nt_8=(nv_subTagIndex - 1),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))];var nv_preSubTag2 = nv_subTags[((nt_9=(nv_subTagIndex - 2),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))];var nv_preSubTagWidth1 = nv_getSubTagWidth(nv_preSubTag1,nv_systemType);var nv_preSubTagWidth2 = nv_getSubTagWidth(nv_preSubTag2,nv_systemType);nv_lineSubTagData = nv_lineSubTagData.nv_slice(0,nv_lineSubTagData.nv_length - 2);nv_newLineSubTagData = [nv_preSubTag2,nv_preSubTag1,nv_subTag];nv_lineTotalWidth = nv_preSubTagWidth1 + nv_preSubTagWidth2} else {nv_lineTotalWidth = 0;nv_newLineSubTagData = [nv_subTag]};if (nv_lineSubTagData.nv_length > 0){nv_lineAtomTagData.nv_sub_tags = nv_lineSubTagData;nv_lineAtomTagData.nv_lineWidth = nv_lineTotalWidth;nv_lineTagsData.nv_push(nv_lineAtomTagData)};nv_formatTagData.nv_push(nv_lineTagsData);nv_lineTagsData = [];nv_lineSubTagData = nv_newLineSubTagData} else {nv_lineSubTagData.nv_push(nv_subTag)};if (nv_subTagIndex === nv_subTagsLength - 1){nv_lineAtomTagData.nv_lineWidth = nv_lineTotalWidth;var nv_newLineAtomTagData = ({});nv_newLineAtomTagData = nv_objectAssign(nv_newLineAtomTagData,nv_lineAtomTagData);nv_newLineAtomTagData.nv_sub_tags = nv_lineSubTagData;nv_lineTagsData.nv_push(nv_newLineAtomTagData);nv_lineSubTagData = []};nv_lineTotalWidth += nv_subTagWidth}} else if (nv_atomTag.nv_rule_id === 0){var nv_atomTagCompleteWidth = nv_atomTag.nv_sub_tags.nv_reduce((function (nv_previousValue,nv_currentValue){return(nv_previousValue + nv_getSubTagWidth(nv_currentValue,nv_systemType))}),0);if (nv_lineTotalWidth + nv_atomTagCompleteWidth > nv_constraintWidth){if (nv_atomTag.nv_sub_tags.nv_length === 1 && nv_atomTag.nv_sub_tags[(0)].nv_type === 3){if (nv_formatTagData.nv_length + 1 === nv_numberOfLines){nv_atomTag.nv_tbType = 2;nv_lineTagsData.nv_push(nv_atomTag);nv_formatTagData.nv_push(nv_lineTagsData);nv_lineTagsData = [];nv_lineTotalWidth = 0} else {break}} else {if (nv_lineTagsData.nv_length > 0){nv_formatTagData.nv_push(nv_lineTagsData)};nv_lineTagsData = [nv_atomTag];nv_lineTotalWidth = nv_atomTagCompleteWidth}} else {nv_lineTotalWidth += nv_atomTagCompleteWidth;nv_lineTagsData.nv_push(nv_atomTag)}} else if (nv_atomTag.nv_rule_id === 4){((function (){var nv_subTagWidthSum = 0;var nv_breakIndex = nv_atomTag.nv_sub_tags.nv_findIndex((function (nv_item){var nv_width = nv_getSubTagWidth(nv_item,nv_systemType);nv_subTagWidthSum += nv_width;return(nv_lineTotalWidth + nv_subTagWidthSum > nv_constraintWidth)}));if (nv_breakIndex === -1){nv_lineTagsData.nv_push(nv_atomTag);nv_lineTotalWidth += nv_subTagWidthSum} else if (nv_breakIndex === 0){if (nv_lineTagsData.nv_length > 0){nv_formatTagData.nv_push(nv_lineTagsData);nv_lineTotalWidth = 0;nv_lineTagsData = [];nv_lineSubTagData = []};nv_lineTagsData = [nv_atomTag];nv_lineTotalWidth = nv_atomTag.nv_sub_tags.nv_reduce((function (nv_previousValue,nv_currentValue){return(nv_previousValue + nv_getSubTagWidth(nv_currentValue,nv_systemType))}),0)} else {var nv_keepSubTags = nv_atomTag.nv_sub_tags.nv_slice(0,nv_breakIndex);var nv_keepSubTagsWidth = nv_keepSubTags.nv_reduce((function (nv_previousValue,nv_currentValue){return(nv_previousValue + nv_getSubTagWidth(nv_currentValue,nv_systemType))}),0);var nv_lineTag = ({});nv_lineTag = nv_objectAssign(nv_lineTag,nv_atomTag);nv_lineTag = nv_objectAssign(nv_lineTag,({nv_sub_tags:nv_keepSubTags,}));nv_lineTagsData.nv_push(nv_lineTag);nv_lineTotalWidth += nv_keepSubTagsWidth}}))()};if (nv_atomTagIndex === nv_tagsInfo.nv_length - 1){nv_formatTagData.nv_push(nv_lineTagsData)}};return(nv_formatTagData)};var nv_convertColor = function nv_convertColor(nv_color){var nv_newColor = nv_color;if (nv_color.nv_indexOf('#') !== -1 && nv_color.nv_length === 9){var nv_value = nv_color.nv_split('#')[(1)];nv_newColor = '#' + nv_value.nv_slice(2) + nv_value.nv_slice(0,2)};return(nv_newColor)};var nv_getTagBackground = function nv_getTagBackground(nv_tagData){if (nv_tagData[("nv_"+'background_url')] && nv_tagData.nv_background_url){return('url(' + nv_tagData.nv_background_url + ') no-repeat cover center')};if (nv_tagData[("nv_"+'background_image')] && nv_tagData.nv_background_image){return('url(' + nv_tagData.nv_background_image + ') no-repeat cover center')};if (nv_tagData[("nv_"+'gradient_color')] && nv_tagData.nv_gradient_color){var nv__tagData_gradient_col;var nv__tagData_gradient_col2;var nv__tagData_gradient_col3;var nv__tagData_gradient_col4;var nv__tagData_gradient_col5;var nv_direction = ((nv__tagData_gradient_col = nv_tagData.nv_gradient_color) === null || nv__tagData_gradient_col === void(0 ? void(0):nv__tagData_gradient_col.nv_direction)) === 1 ? 'to bottom':'to right';var nv_startColor = (nv_tagData && nv_tagData.nv_gradient_color && nv_tagData.nv_gradient_color.nv_start_color) ? nv_tagData.nv_gradient_color.nv_start_color:'transparent';var nv_endColor = (nv_tagData && nv_tagData.nv_gradient_color && nv_tagData.nv_gradient_color.nv_end_color) ? nv_tagData.nv_gradient_color.nv_end_color:'transparent';return('linear-gradient(' + nv_direction + ',' + nv_startColor + ',' + nv_endColor + ')')};if (nv_tagData[("nv_"+'background_color')] && nv_tagData.nv_background_color){return(nv_convertColor(nv_tagData.nv_background_color))};return('transparent')};var nv_getDefaultOptionsTag = function nv_getDefaultOptionsTag(nv_tagsData,nv_systemType){var nv_formatTagData = [];nv_tagsData.nv_forEach((function (nv_lineTag){var nv_formatLineTagData = [];nv_lineTag.nv_forEach((function (nv_atomTag){var nv_formatAtomTag = ({});var nv_atomTagBackground = nv_getTagBackground(nv_atomTag);nv_formatAtomTag.nv_tag_background = nv_atomTagBackground;nv_objectKeys(nv_defaultAtomTagOptions).nv_forEach((function (nv_atomKey){nv_formatAtomTag[((nt_16=(nv_atomKey),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))] = nv_atomTag[((nt_17=(nv_atomKey),null==nt_17?undefined:'number'=== typeof nt_17?nt_17:"nv_"+nt_17))] && nv_atomTag[((nt_18=(nv_atomKey),null==nt_18?undefined:'number'=== typeof nt_18?nt_18:"nv_"+nt_18))] !== '' ? nv_atomTag[((nt_19=(nv_atomKey),null==nt_19?undefined:'number'=== typeof nt_19?nt_19:"nv_"+nt_19))]:nv_defaultAtomTagOptions[((nt_20=(nv_atomKey),null==nt_20?undefined:'number'=== typeof nt_20?nt_20:"nv_"+nt_20))]}));var nv_tagH = nv_formatAtomTag.nv_use_dynamic_height ? nv_formatAtomTag.nv_tag_height:16;var nv_borderW = 0;if (nv_formatAtomTag.nv_border_color === 'transparent'){nv_borderW = 0} else if (nv_formatAtomTag.nv_use_dynamic_border_width){nv_borderW = nv_formatAtomTag.nv_border_width * 1} else {nv_borderW = 1};nv_tagH = +(nv_formatAtomTag.nv_tag_height) * 2 - nv_borderW * (nv_systemType === 'iOS' ? 4:2);nv_formatAtomTag.nv_system_type = nv_systemType;var nv_subTags = nv_atomTag.nv_sub_tags;var nv_formatSubTagData = [];var nv_isHaveLongText = false;nv_subTags.nv_forEach((function (nv_subTag){var nv_formatSubTag = ({});var nv_subTagBackground = nv_getTagBackground(nv_subTag);nv_formatSubTag.nv_tag_background = nv_subTagBackground;nv_objectKeys(nv_defaultSubTagOptions).nv_forEach((function (nv_subKey){nv_formatSubTag[((nt_21=(nv_subKey),null==nt_21?undefined:'number'=== typeof nt_21?nt_21:"nv_"+nt_21))] = nv_subTag[((nt_22=(nv_subKey),null==nt_22?undefined:'number'=== typeof nt_22?nt_22:"nv_"+nt_22))] && nv_subTag[((nt_23=(nv_subKey),null==nt_23?undefined:'number'=== typeof nt_23?nt_23:"nv_"+nt_23))] !== '' ? nv_subTag[((nt_24=(nv_subKey),null==nt_24?undefined:'number'=== typeof nt_24?nt_24:"nv_"+nt_24))]:nv_defaultSubTagOptions[((nt_25=(nv_subKey),null==nt_25?undefined:'number'=== typeof nt_25?nt_25:"nv_"+nt_25))]}));if (nv_systemType === 'iOS' || nv_systemType === 'Android'){var nv_subTagBorderW = 0;if (nv_formatSubTag.nv_border_color === 'transparent'){nv_subTagBorderW = 0} else if (nv_formatSubTag.nv_use_dynamic_border_width === '1'){nv_subTagBorderW = nv_formatSubTag.nv_border_width * 1} else {nv_subTagBorderW = 1};var nv_subTagH = nv_tagH - nv_subTagBorderW * (nv_systemType === 'iOS' ? 4:2);nv_formatSubTag.nv_sub_tag_height = nv_subTagH;var nv_subTagLH = nv_subTagH;if (nv_systemType === 'Android' && nv_subTagH > 28){nv_subTagLH = nv_subTagH - 1};nv_formatSubTag.nv_sub_tag_line_height = nv_subTagLH} else {nv_formatSubTag.nv_sub_tag_height = 'unset';nv_formatSubTag.nv_sub_tag_line_height = 'unset'};var nv_newSubTagData = ({});nv_newSubTagData = nv_objectAssign(nv_newSubTagData,nv_subTag);nv_newSubTagData = nv_objectAssign(nv_newSubTagData,nv_formatSubTag);nv_formatSubTagData.nv_push(nv_newSubTagData);if (nv_subTag.nv_type === 3){nv_isHaveLongText = true}}));nv_formatAtomTag.nv_is_have_long_text = nv_isHaveLongText;var nv_newLineTagData = ({});nv_newLineTagData = nv_objectAssign(nv_newLineTagData,nv_atomTag);nv_newLineTagData = nv_objectAssign(nv_newLineTagData,nv_formatAtomTag);nv_newLineTagData = nv_objectAssign(nv_newLineTagData,({nv_sub_tags:nv_formatSubTagData,}));nv_formatLineTagData.nv_push(nv_newLineTagData)}));nv_formatTagData.nv_push(nv_formatLineTagData)}));return(nv_formatTagData)};var nv_formatTag = function nv_formatTag(nv_tagsInfo,nv_constraintWidth,nv_systemInfo,nv_tagSpace,nv_numberOfLines){var nv_systemTypeStr = 'webview';var nv_system = nv_systemInfo.nv_system;if (nv_system.nv_indexOf('iOS') > -1){nv_systemTypeStr = 'iOS'} else if (nv_system.nv_indexOf('Android') > -1){nv_systemTypeStr = 'Android'};var nv_formatLineTagData = [];if (!nv_constraintWidth){nv_formatLineTagData = [nv_tagsInfo]} else {nv_formatLineTagData = nv_getFormatTagData(nv_tagsInfo,nv_constraintWidth,nv_tagSpace,nv_systemTypeStr,nv_numberOfLines)};var nv_formatOptionTagData = nv_getDefaultOptionsTag(nv_formatLineTagData,nv_systemTypeStr);return(nv_formatOptionTagData)};nv_module.nv_exports = ({nv_formatTag:nv_formatTag,});return nv_module.nv_exports;}

f_['./package/preview/picker/poi-coupon.wxml']={};
f_['./package/preview/picker/poi-coupon.wxml']['getDrugActiveCouponId'] =nv_require("m_./package/preview/picker/poi-coupon.wxml:getDrugActiveCouponId");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_poiCouponListItem,nv_drugActiveProductCouponViewId,nv_tempPoicouponViewId){var nv_activeId = '';switch(~~nv_poiCouponListItem.nv_poi_coupon_valid){case 1:nv_activeId = nv_tempPoicouponViewId;break;case 3:nv_activeId = nv_drugActiveProductCouponViewId;break;default:break;};return(nv_activeId)});return nv_module.nv_exports;}

f_['./package/preview/preview.wxml']={};
f_['./package/preview/preview.wxml']['twoNum'] =nv_require("m_./package/preview/preview.wxml:twoNum");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_num){return(nv_parseFloat(nv_num).nv_toFixed(1))});return nv_module.nv_exports;}
f_['./package/preview/preview.wxml']['utils'] =f_['./utils-wxs/isEmpty.wxs'] || nv_require("p_./utils-wxs/isEmpty.wxs");
f_['./package/preview/preview.wxml']['utils']();

f_['./package/shopping-guide/array.wxs'] = nv_require("p_./package/shopping-guide/array.wxs");
function np_4(){var nv_module={nv_exports:{}};function nv_slice(nv_a,nv_b,nv_c){return(nv_a.nv_slice(nv_b,nv_c))};nv_module.nv_exports = ({nv_slice:nv_slice,});return nv_module.nv_exports;}

f_['./package/shopping-guide/components/coupon-modal/index.wxml']={};
f_['./package/shopping-guide/components/coupon-modal/index.wxml']['array'] =f_['./package/shopping-guide/array.wxs'] || nv_require("p_./package/shopping-guide/array.wxs");
f_['./package/shopping-guide/components/coupon-modal/index.wxml']['array']();

f_['./package/shopping-guide/index.wxml']={};
f_['./package/shopping-guide/index.wxml']['array'] =f_['./package/shopping-guide/array.wxs'] || nv_require("p_./package/shopping-guide/array.wxs");
f_['./package/shopping-guide/index.wxml']['array']();

var x=['./package/brand-newer-coupon/components/page-loading/index.wxml','./package/channel-search/template/search-guide.wxml','./suggest-poi.wxml','./package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml','./package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml','./package/goods-details-dynamic/goods-details-occupied.wxml','./package/order-info/components/order-map/order-map.wxml','../prescription-progress/prescription-progress.wxml','./package/order-info/components/prescription-progress/prescription-progress.wxml','./package/order-info/drug-recommend-more.wxml','./package/order-info/empty-picker.wxml','./package/order-info/share-activity/invitation-popup.wxml','./package/preview/coupon/coupon-status-img.wxml','./package/preview/coupon/coupon.wxml','coupon-status-img.wxml','./package/preview/picker/address.wxml','./package/preview/picker/arrival-time/arrival-time.wxml','./package/preview/picker/coupon-title.wxml','./package/preview/picker/coupon.wxml','coupon-title.wxml','../coupon/coupon.wxml','./package/preview/picker/empty-picker.wxml','./package/preview/picker/option-picker.wxml','./package/preview/picker/poi-coupon.wxml','./package/preview/picker/shipping-coupon.wxml','./package/preview/privacy/privacy.wxml','./package/privacy_protection/privacy_protection.wxml','./package/shopping-guide/components/page-loading/index.wxml'];d_[x[0]]={}
d_[x[0]]["page-loading"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':page-loading'
r.wxVkey=b
gg.f=$gdc(f_["./package/brand-newer-coupon/components/page-loading/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["search-guide"]=function(e,s,r,gg){
var z=gz$gwx1_2()
var b=x[1]+':search-guide'
r.wxVkey=b
gg.f=$gdc(f_["./package/channel-search/template/search-guide.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'flash-button',['bind:onPress',5,'class',1,'data-history',2,'data-idx',3,'data-item',4,'icon',5,'size',6,'text',7,'type',8],[],oH,hG,gg)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,3,cF,e,s,gg,fE,'item','index','{{item.label_name}}')
}
oD.wxXCkey=1
oD.wxXCkey=3
}
var xC=_v()
_(r,xC)
if(_oz(z,14,e,s,gg)){xC.wxVkey=1
var aL=_v()
_(xC,aL)
var tM=function(bO,eN,oP,gg){
var oR=_v()
_(oP,oR)
if(_oz(z,18,bO,eN,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['bindtap',19,'class',1,'data-id',2,'data-index',3,'data-item',4,'data-poi-id-str',5,'data-suggest',6],[],bO,eN,gg)
var cT=_n('view')
_rz(z,cT,'class',27,bO,eN,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,28,bO,eN,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,29,bO,eN,gg)){oV.wxVkey=1
}
var cW=_v()
_(cT,cW)
var oX=_oz(z,31,bO,eN,gg)
var lY=_gd(x[1],oX,e_,d_)
if(lY){
var aZ=_1z(z,30,bO,eN,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[1],1,2033)
hU.wxXCkey=1
oV.wxXCkey=1
_(fS,cT)
_(oR,fS)
}
else{oR.wxVkey=2
}
oR.wxXCkey=1
return oP
}
aL.wxXCkey=2
_2z(z,16,tM,e,s,gg,aL,'item','idx','{{idx}}')
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
d_[x[3]]["search-header-noresult-full"]=function(e,s,r,gg){
var z=gz$gwx1_3()
var b=x[3]+':search-header-noresult-full'
r.wxVkey=b
gg.f=$gdc(f_["./package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oB,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oB,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(oB,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oB,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["search-recommend-poi"]=function(e,s,r,gg){
var z=gz$gwx1_4()
var b=x[4]+':search-recommend-poi'
r.wxVkey=b
gg.f=$gdc(f_["./package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-poi',2],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
var oH=_n('view')
_rz(z,oH,'class',8,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',9,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,12,e,s,gg)){cI.wxVkey=1
var tM=_mz(z,'discount-info',['discountList',13,'maxShowLen',1,'style',2],[],e,s,gg)
_(cI,tM)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(oD,oH)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,16,e,s,gg)){xC.wxVkey=1
var eN=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['catchtap',22,'class',1,'data-poi',2,'data-scheme',3,'data-spu',4,'data-spu-index',5],[],fS,oR,gg)
var cW=_mz(z,'flash-price',['class',29,'originPrice',1,'price',2,'size',3,'unit',4],[],fS,oR,gg)
_(oV,cW)
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,21,xQ,e,s,gg,oP,'product','productIndex','')
var bO=_v()
_(eN,bO)
if(_oz(z,34,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(xC,eN)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var oH=_mz(z,'map',['bindtap',0,'class',1,'id',1,'includePoints',2,'latitude',3,'longitude',4,'markers',5,'scale',6],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
var oJ=e_[x[6]].j
_ic(x[7],e_,x[6],e,s,cI,gg);
oJ.pop()
}
cI.wxXCkey=1
_(r,oH)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx1_7()
var aL=_n('cover-view')
_rz(z,aL,'class',0,e,s,gg)
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,2,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,1,bO,e,s,gg,eN,'item','index','')
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(r,aL)
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["drug-recommend-more"]=function(e,s,r,gg){
var z=gz$gwx1_8()
var b=x[9]+':drug-recommend-more'
r.wxVkey=b
gg.f=$gdc(f_["./package/order-info/drug-recommend-more.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',3,'class',1,'data-poi',2,'data-poistr',3,'data-scheme',4,'data-sku',5,'data-spu',6,'data-spuindex',7,'data-upc',8],[],fE,oD,gg)
var cI=_n('view')
_rz(z,cI,'class',12,fE,oD,gg)
var oJ=_n('view')
_rz(z,oJ,'class',13,fE,oD,gg)
var lK=_n('view')
_rz(z,lK,'class',14,fE,oD,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,15,fE,oD,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,16,fE,oD,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
var eN=_n('view')
_rz(z,eN,'class',17,fE,oD,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,18,fE,oD,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,19,fE,oD,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(oJ,eN)
_(cI,oJ)
var xQ=_n('view')
_rz(z,xQ,'class',20,fE,oD,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,21,fE,oD,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,22,fE,oD,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(cI,xQ)
_(oH,cI)
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx1_8()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["empty-picker"]=function(e,s,r,gg){
var z=gz$gwx1_9()
var b=x[10]+':empty-picker'
r.wxVkey=b
gg.f=$gdc(f_["./package/order-info/empty-picker.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx1_9()
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx1_10()
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["coupon-status-img"]=function(e,s,r,gg){
var z=gz$gwx1_11()
var b=x[12]+':coupon-status-img'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/coupon/coupon-status-img.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx1_11()
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx1_12()
var b=x[13]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/coupon/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=e_[x[13]].i
_ai(oB,x[14],e_,x[13],1,25)
var xC=_mz(z,'view',['bindtap',1,'class',1,'data-couponid',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
var cI=_n('view')
_rz(z,cI,'class',7,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
else if(_oz(z,10,e,s,gg)){oJ.wxVkey=2
}
oJ.wxXCkey=1
_(hG,cI)
oH.wxXCkey=1
_(xC,hG)
var fE=_v()
_(xC,fE)
if(_oz(z,11,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
var aL=_mz(z,'view',['bindtap',13,'class',1,'data-couponid',2,'data-key',3],[],e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,20,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,18,eN,e,s,gg,tM,'reason','index','{{index}}')
_(cF,aL)
}
var cT=_v()
_(xC,cT)
var hU=_oz(z,22,e,s,gg)
var oV=_gd(x[13],hU,e_,d_)
if(oV){
var cW=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[13],1,2331)
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,xC)
oB.pop()
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx1_12()
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["picker-address"]=function(e,s,r,gg){
var z=gz$gwx1_13()
var b=x[15]+':picker-address'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/address.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'scrollIntoView',1,'scrollY',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,7,hG,cF,gg)){oJ.wxVkey=1
var lK=_mz(z,'view',['bindtap',8,'class',1,'data-id',2,'id',3],[],hG,cF,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,12,hG,cF,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,13,hG,cF,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,14,hG,cF,gg)){eN.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,5,fE,e,s,gg,oD,'item','index','{{item.id}}')
var bO=_v()
_(xC,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,17,oR,xQ,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
if(_oz(z,18,oR,xQ,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,15,oP,e,s,gg,bO,'item','index','{{item.id}}')
var cW=_v()
_(xC,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,21,aZ,lY,gg)){b3.wxVkey=1
var o4=_v()
_(b3,o4)
if(_oz(z,22,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,19,oX,e,s,gg,cW,'item','index','{{item.id}}')
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx1_13()
return r
}
e_[x[15]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
d_[x[16]]["arrival-time"]=function(e,s,r,gg){
var z=gz$gwx1_14()
var b=x[16]+':arrival-time'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/arrival-time/arrival-time.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'data-r',1,'data-test',2,'scrollIntoView',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bindtap',11,'class',1,'data-status',2,'data-unixtime',3,'id',4],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,16,oH,hG,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,9,cF,e,s,gg,fE,'item','index','{{index}}')
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx1_14()
return r
}
e_[x[16]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
d_[x[17]]["coupon-title"]=function(e,s,r,gg){
var z=gz$gwx1_15()
var b=x[17]+':coupon-title'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/coupon-title.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx1_15()
return r
}
e_[x[17]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
d_[x[18]]["picker-coupon"]=function(e,s,r,gg){
var z=gz$gwx1_16()
var b=x[18]+':picker-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
var oB=e_[x[18]].i
_ai(oB,x[19],e_,x[18],1,32)
_ai(oB,x[20],e_,x[18],1,65)
var xC=_v()
_(r,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
var oJ=_v()
_(hG,oJ)
var lK=_oz(z,8,e,s,gg)
var aL=_gd(x[18],lK,e_,d_)
if(aL){
var tM=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[18],1,537)
var eN=_v()
_(hG,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,13,xQ,oP,gg)
var oV=_gd(x[18],hU,e_,d_)
if(oV){
var cW=_1z(z,12,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[18],1,625)
return oR
}
eN.wxXCkey=2
_2z(z,10,bO,e,s,gg,eN,'item','index','{{item.coupon_view_id}}')
}
var oH=_v()
_(cF,oH)
if(_oz(z,14,e,s,gg)){oH.wxVkey=1
var oX=_v()
_(oH,oX)
var lY=_oz(z,16,e,s,gg)
var aZ=_gd(x[18],lY,e_,d_)
if(aZ){
var t1=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[18],1,879)
var e2=_v()
_(oH,e2)
var b3=function(x5,o4,o6,gg){
var c8=_v()
_(o6,c8)
var h9=_oz(z,21,x5,o4,gg)
var o0=_gd(x[18],h9,e_,d_)
if(o0){
var cAB=_1z(z,20,x5,o4,gg) || {}
var cur_globalf=gg.f
c8.wxXCkey=3
o0(cAB,cAB,c8,gg)
gg.f=cur_globalf
}
else _w(h9,x[18],1,972)
return o6
}
e2.wxXCkey=2
_2z(z,18,b3,e,s,gg,e2,'item','index','{{item.coupon_view_id}}')
}
var cI=_v()
_(cF,cI)
if(_oz(z,22,e,s,gg)){cI.wxVkey=1
var oBB=_v()
_(cI,oBB)
var lCB=_oz(z,24,e,s,gg)
var aDB=_gd(x[18],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,23,e,s,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[18],1,1251)
var eFB=_v()
_(cI,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_v()
_(oJB,cLB)
var hMB=_oz(z,29,xIB,oHB,gg)
var oNB=_gd(x[18],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,28,xIB,oHB,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[18],1,1339)
return oJB
}
eFB.wxXCkey=2
_2z(z,26,bGB,e,s,gg,eFB,'item','index','{{item.coupon_view_id}}')
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,cF)
}
else{fE.wxVkey=2
}
fE.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
oB.pop()
oB.pop()
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx1_16()
return r
}
e_[x[18]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["empty-picker"]=function(e,s,r,gg){
var z=gz$gwx1_17()
var b=x[21]+':empty-picker'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/empty-picker.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx1_17()
return r
}
e_[x[21]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["option-picker"]=function(e,s,r,gg){
var z=gz$gwx1_18()
var b=x[22]+':option-picker'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/option-picker.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx1_18()
return r
}
e_[x[22]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
d_[x[23]]["picker-poi-coupon"]=function(e,s,r,gg){
var z=gz$gwx1_19()
var b=x[23]+':picker-poi-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/poi-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[23]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,9,cI,oH,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,10,cI,oH,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'coupon-cash',['activeID',15,'bindonSelectCashCoupon',1,'buzLine',2,'coupon',3,'couponType',4,'index',5,'noUse',6,'openProductCouponMutil',7,'tplType',8],[],xQ,oP,gg)
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,13,bO,cI,oH,gg,eN,'couponItem','idx','{{couponItem.id}}')
tM.wxXCkey=1
}
aL.wxXCkey=1
aL.wxXCkey=3
return oJ
}
cF.wxXCkey=4
_2z(z,7,hG,e,s,gg,cF,'item','index','{{item.id}}')
var hU=_n('view')
_rz(z,hU,'class',24,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,25,e,s,gg)){oV.wxVkey=1
}
var oX=_n('view')
_rz(z,oX,'class',26,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,27,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var aZ=_n('view')
_rz(z,aZ,'class',28,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,29,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,30,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(aZ,b3)
if(_oz(z,31,e,s,gg)){b3.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
_(lY,aZ)
}
lY.wxXCkey=1
_(hU,oX)
var cW=_v()
_(hU,cW)
if(_oz(z,32,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fE,hU)
_(oD,fE)
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx1_19()
return r
}
e_[x[23]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["picker-shipping-coupon"]=function(e,s,r,gg){
var z=gz$gwx1_20()
var b=x[24]+':picker-shipping-coupon'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/picker/shipping-coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_mz(z,'scroll-view',['class',5,'scrollY',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
var cI=_v()
_(hG,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_mz(z,'coupon-cash',['activeID',12,'bindonSelectCashCoupon',1,'coupon',2,'index',3,'tplType',4],[],aL,lK,gg)
_(tM,bO)
return tM
}
cI.wxXCkey=4
_2z(z,10,oJ,e,s,gg,cI,'couponItem','idx','{{couponItem.id}}')
}
var oH=_v()
_(cF,oH)
if(_oz(z,17,e,s,gg)){oH.wxVkey=1
var oP=_v()
_(oH,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'coupon-cash',['bindonSelectCashCoupon',22,'coupon',1,'index',2,'noUse',3,'tplType',4],[],fS,oR,gg)
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,20,xQ,e,s,gg,oP,'couponItem','idx','{{couponItem.id}}')
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
_(fE,cF)
var cW=_n('view')
_rz(z,cW,'class',27,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',28,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,29,e,s,gg)){aZ.wxVkey=1
}
else{aZ.wxVkey=2
var t1=_v()
_(aZ,t1)
if(_oz(z,30,e,s,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
}
aZ.wxXCkey=1
_(cW,lY)
var oX=_v()
_(cW,oX)
if(_oz(z,31,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(fE,cW)
_(oD,fE)
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m19=function(e,s,r,gg){
var z=gz$gwx1_20()
return r
}
e_[x[24]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
d_[x[25]]["privacy-template"]=function(e,s,r,gg){
var z=gz$gwx1_21()
var b=x[25]+':privacy-template'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/privacy/privacy.wxml"],"",1)
if(p_[b]){_wl(b,x[25]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m20=function(e,s,r,gg){
var z=gz$gwx1_21()
return r
}
e_[x[25]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
d_[x[26]]["privacy_protection"]=function(e,s,r,gg){
var z=gz$gwx1_22()
var b=x[26]+':privacy_protection'
r.wxVkey=b
gg.f=$gdc(f_["./package/privacy_protection/privacy_protection.wxml"],"",1)
if(p_[b]){_wl(b,x[26]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var hG=_v()
_(fE,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m21=function(e,s,r,gg){
var z=gz$gwx1_22()
return r
}
e_[x[26]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
d_[x[27]]["page-loading"]=function(e,s,r,gg){
var z=gz$gwx1_23()
var b=x[27]+':page-loading'
r.wxVkey=b
gg.f=$gdc(f_["./package/shopping-guide/components/page-loading/index.wxml"],"",1)
if(p_[b]){_wl(b,x[27]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m22=function(e,s,r,gg){
var z=gz$gwx1_23()
return r
}
e_[x[27]]={f:m22,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/components/page-loading/index.wxml'] = [$gwx1, './package/brand-newer-coupon/components/page-loading/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/components/page-loading/index.wxml'] = $gwx1( './package/brand-newer-coupon/components/page-loading/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/template/search-guide.wxml'] = [$gwx1, './package/channel-search/template/search-guide.wxml'];else __wxAppCode__['package/channel-search/template/search-guide.wxml'] = $gwx1( './package/channel-search/template/search-guide.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml'] = [$gwx1, './package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml'];else __wxAppCode__['package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml'] = $gwx1( './package/channel-search/template/search-header-noresultfull/search-header-noresultfull.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml'] = [$gwx1, './package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml'];else __wxAppCode__['package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml'] = $gwx1( './package/channel-search/template/search-recommend-poi/search-recommend-poi.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/goods-details-occupied.wxml'] = [$gwx1, './package/goods-details-dynamic/goods-details-occupied.wxml'];else __wxAppCode__['package/goods-details-dynamic/goods-details-occupied.wxml'] = $gwx1( './package/goods-details-dynamic/goods-details-occupied.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/components/order-map/order-map.wxml'] = [$gwx1, './package/order-info/components/order-map/order-map.wxml'];else __wxAppCode__['package/order-info/components/order-map/order-map.wxml'] = $gwx1( './package/order-info/components/order-map/order-map.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/components/prescription-progress/prescription-progress.wxml'] = [$gwx1, './package/order-info/components/prescription-progress/prescription-progress.wxml'];else __wxAppCode__['package/order-info/components/prescription-progress/prescription-progress.wxml'] = $gwx1( './package/order-info/components/prescription-progress/prescription-progress.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/drug-recommend-more.wxml'] = [$gwx1, './package/order-info/drug-recommend-more.wxml'];else __wxAppCode__['package/order-info/drug-recommend-more.wxml'] = $gwx1( './package/order-info/drug-recommend-more.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/empty-picker.wxml'] = [$gwx1, './package/order-info/empty-picker.wxml'];else __wxAppCode__['package/order-info/empty-picker.wxml'] = $gwx1( './package/order-info/empty-picker.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/share-activity/invitation-popup.wxml'] = [$gwx1, './package/order-info/share-activity/invitation-popup.wxml'];else __wxAppCode__['package/order-info/share-activity/invitation-popup.wxml'] = $gwx1( './package/order-info/share-activity/invitation-popup.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/coupon/coupon-status-img.wxml'] = [$gwx1, './package/preview/coupon/coupon-status-img.wxml'];else __wxAppCode__['package/preview/coupon/coupon-status-img.wxml'] = $gwx1( './package/preview/coupon/coupon-status-img.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/coupon/coupon.wxml'] = [$gwx1, './package/preview/coupon/coupon.wxml'];else __wxAppCode__['package/preview/coupon/coupon.wxml'] = $gwx1( './package/preview/coupon/coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/address.wxml'] = [$gwx1, './package/preview/picker/address.wxml'];else __wxAppCode__['package/preview/picker/address.wxml'] = $gwx1( './package/preview/picker/address.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/arrival-time/arrival-time.wxml'] = [$gwx1, './package/preview/picker/arrival-time/arrival-time.wxml'];else __wxAppCode__['package/preview/picker/arrival-time/arrival-time.wxml'] = $gwx1( './package/preview/picker/arrival-time/arrival-time.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/coupon-title.wxml'] = [$gwx1, './package/preview/picker/coupon-title.wxml'];else __wxAppCode__['package/preview/picker/coupon-title.wxml'] = $gwx1( './package/preview/picker/coupon-title.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/coupon.wxml'] = [$gwx1, './package/preview/picker/coupon.wxml'];else __wxAppCode__['package/preview/picker/coupon.wxml'] = $gwx1( './package/preview/picker/coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/empty-picker.wxml'] = [$gwx1, './package/preview/picker/empty-picker.wxml'];else __wxAppCode__['package/preview/picker/empty-picker.wxml'] = $gwx1( './package/preview/picker/empty-picker.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/option-picker.wxml'] = [$gwx1, './package/preview/picker/option-picker.wxml'];else __wxAppCode__['package/preview/picker/option-picker.wxml'] = $gwx1( './package/preview/picker/option-picker.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/poi-coupon.wxml'] = [$gwx1, './package/preview/picker/poi-coupon.wxml'];else __wxAppCode__['package/preview/picker/poi-coupon.wxml'] = $gwx1( './package/preview/picker/poi-coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/picker/shipping-coupon.wxml'] = [$gwx1, './package/preview/picker/shipping-coupon.wxml'];else __wxAppCode__['package/preview/picker/shipping-coupon.wxml'] = $gwx1( './package/preview/picker/shipping-coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/privacy/privacy.wxml'] = [$gwx1, './package/preview/privacy/privacy.wxml'];else __wxAppCode__['package/preview/privacy/privacy.wxml'] = $gwx1( './package/preview/privacy/privacy.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/privacy_protection/privacy_protection.wxml'] = [$gwx1, './package/privacy_protection/privacy_protection.wxml'];else __wxAppCode__['package/privacy_protection/privacy_protection.wxml'] = $gwx1( './package/privacy_protection/privacy_protection.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shopping-guide/components/page-loading/index.wxml'] = [$gwx1, './package/shopping-guide/components/page-loading/index.wxml'];else __wxAppCode__['package/shopping-guide/components/page-loading/index.wxml'] = $gwx1( './package/shopping-guide/components/page-loading/index.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/brand-newer-coupon/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../api/analytics.js"),_=i.event,a=i.manual_pv,t={_PV:function(){var i=this.queryOptions,_=i.authId,t={c_id:"c_waimai_aoot2vs8",val_lab:{custom:{config_activity_id:i.pageId,auth_id:_}}};console.log("========>>>>页面曝光",t),a(t)},_lx_activityOver:function(){var i=this.queryOptions,a=i.authId,t={event_type:"view",val_bid:"b_waimai_0acth9ie_mv",val_lab:{config_activity_id:i.pageId,auth_id:a}};console.log("========>>>>页面曝光b_waimai_0acth9ie_mv",t),_(t)},_lx_newerCouponViewInit:function(){var i=this.queryOptions,a=i.authId,t=i.pageId,e=this.data.newerCoupon,o=e.brand_customer_coupon_list,n=e.customer_coupon_package_price,c={event_type:"view",val_bid:"b_waimai_y3c99yih_mv",val_lab:{config_activity_id:t,auth_id:a,coupon_count:o?o.length:0,coupon_id:(o||[]).map((function(i){return i.coupon_id})).join(","),total_amount:n}};console.log("========>>>>页面曝光b_waimai_y3c99yih_mv",c),_(c)},_lx_newerCouponViewAfter:function(){var i=this.queryOptions,a=i.authId,t=i.pageId,e=this.data.newerCoupon,o=e.brand_customer_coupon_list,n=e.inform_user_type,c={event_type:"view",val_bid:"b_waimai_dcfd2q3b_mv",val_lab:{config_activity_id:t,auth_id:a,coupon_id:(o||[]).map((function(i){return i.coupon_id})).join(","),coupon_status:(o||[]).map((function(i){return i.coupon_receive_status})).join(","),is_fail:Boolean((o||[]).find((function(i){var _=i.coupon_receive_status;return 0!==Number(_)}))),user_type:n?1:2}};console.log("==========b_waimai_dcfd2q3b_mv",c),_(c)},_lx_couponGet:function(){var i=this.queryOptions,a=i.authId,t=i.pageId,e=this.data.newerCoupon,o=e.brand_customer_coupon_list,n=e.customer_coupon_package_price,c={event_type:"click",val_bid:"b_waimai_sn5ri9es_mc",val_lab:{config_activity_id:t,auth_id:a,coupon_count:o?o.length:0,coupon_id:(o||[]).map((function(i){return i.coupon_id})).join(","),total_amount:n}};console.log("============b_waimai_sn5ri9es_mc",c),_(c)},_lx_authView:function(){var i=this.queryOptions,a=i.authId,t={event_type:"view",val_bid:"b_waimai_0rq1bzk4_mv",val_lab:{config_activity_id:i.pageId,auth_id:a}};console.log("============b_waimai_0rq1bzk4_mv",t),_(t)},_lx_authBtnClick:function(i){var a=i.compliance_param,t=i.kid_birthday,e=i.kid_name,o=this.queryOptions,n=o.authId,c={event_type:"click",val_bid:"b_waimai_1wgzkai8_mc",val_lab:{config_activity_id:o.pageId,auth_id:n,compliance_param:a,kid_birthday:t||-999,kid_name:e||-999}};console.log("============b_waimai_1wgzkai8_mc",c),_(c)},_lx_authToastView:function(i){var a=this.queryOptions,t=a.authId,e={event_type:"view",val_bid:"b_waimai_wefnidh6_mv",val_lab:{config_activity_id:a.pageId,auth_id:t,failure_reason:i}};console.log("============b_waimai_wefnidh6_mv",e),_(e)},_lx_activityDescView:function(){var i=this.queryOptions,a=i.authId,t=i.pageId,e=this.data.newerCoupon.inform_user_type,o={event_type:"view",val_bid:"b_waimai_bmfnxfal_mv",val_lab:{config_activity_id:t,auth_id:a,decide_type:this.decide_type||2,user_type:e?1:2}};console.log("======b_waimai_bmfnxfal_mv",o),_(o)},_lx_couponItemUnReceived:function(i){var a=this.queryOptions.pageId,t=this.data.newerCoupon.inform_user_type,e={event_type:"click",val_bid:"b_waimai_w5mt21us_mc",val_lab:{auth_id:i.authId||-999,config_activity_id:a,coupon_id:i.coupon_id,user_type:t?1:2,result_type:i.result_type}};_(e)},_lx_couponItemReceived:function(i){var a=this.queryOptions.pageId,t=this.data.newerCoupon.inform_user_type,e={event_type:"click",val_bid:"b_waimai_4kgz1u47_mc",val_lab:{auth_id:i.authId||-999,config_activity_id:a,coupon_id:i.coupon_id,user_type:t?1:2}};_(e)}};module.exports=function(i){return Object.assign(i,t),i};
},{isPage:false,isComponent:false,currentFile:'package/brand-newer-coupon/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/categoryTypeUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.subCategoryType=exports.secondCategoryType=exports.entranceId=exports.categoryType=void 0;var e=require("../../adapter/index.js"),r=function(){var r=e.Storage.getStorageSync("ENV"),t={dev:{categoryType:223304,secondCategoryType:223304,entranceId:""},qa:{categoryType:224484,secondCategoryType:224848,entranceId:""},beta:{categoryType:224484,secondCategoryType:224848,entranceId:""},st:{categoryType:102620,secondCategoryType:102647,entranceId:102130}};return t[r]?t[r]:{categoryType:102620,secondCategoryType:102647,entranceId:102130}};exports.categoryType=r().categoryType,exports.secondCategoryType=r().secondCategoryType,exports.entranceId=r().entranceId,exports.subCategoryType={102620:"102647",102603:"102633",102604:"102636",102605:"102622",102606:"102623",102529:0,104408:"104409",102530:"104386",102607:"102638",104301:"104407",102608:"102642",102609:"102640",103023:0,104446:0};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/categoryTypeUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),_=Object.freeze({HEADER_LIST:["waimai-sg-search-marketing-campaign","waimai-sg-search-banner-brand"]}),r=Object.freeze({"waimai-sg-search-marketing-campaign":"mach_shangou-supermarket-search-marketing-campaign","waimai-sg-search-banner-brand":"mach_shangou-supermarket-search-banner-brand"}),a=Object.freeze({Hot:"hot",Search:"search",Illegal:"illegal",Suggest:"suggest"}),t=Object.freeze({Default:0,FixedSortFilterBar:1,SecondSearch:2,SecondTextSearch:3,AladdinCard:4});module.exports={SEARCH_INTENT_DRUG:1,FILTER_TYPE_SINGLE:0,FILTER_TYPE_MULTI:1,SEARCH_INTENT_POI:100,SEARCH_INTENT_SPU:200,PRODUCT_SHOW_TYPE_PIC:1,PRODUCT_SHOW_TYPE_TAG:2,PRODUCT_SHOW_TYPE_NONE:3,LOCATION:"LOCATION",HOT_WORD:"HOT_WORD",SUGGEST_WORD:"SUGGEST_WORD",CONFIRM_SEARCH:"CONFIRM_SEARCH",MORE:"MORE",KEY_CLICK_FILTER:"KEY_CLICK_FILTER",KEY_CLICK_SORT:"KEY_CLICK_SORT",DROP_DOWN_FILTER:"DROP_DOWN_FILTER",OVER_PAGE_SEARCH:"OVER_PAGE_SEARCH",OVER_PAGE_FILTER:"OVER_PAGE_FILTER",SEAL_FILTER:"SEAL_FILTER",CORRECT:"CORRECT",SECOND_FILTER:"SECOND_FILTER",KEYWORD_DELETE:"KEYWORD_DELETE",SECOND_SEARCH:"SECOND_SEARCH",RESET_FILTER:"RESET_FILTER",CHANGE_CARD:"CHANGE_CARD",CONFIRM_FILTER:"CONFIRM_FILTER",DROP_DOWN_FILTER_CONFIRM:"DROP_DOWN_FILTER_CONFIRM",NO_RESULT_SEARCH:"NO_RESULT_SEARCH",CLICK_SORT:"CLICK_SORT",NO_RESULT_DATA:{module_id:"noresult_module",template_type:0,native_template_id:"wm_search_fullpage_no_result",mach_template_id:"",default_template_id:"",string_data:{no_result_remind_context:"抱歉，没有符合条件的商家或商品",no_result_remind_additional_context:"建议换个关键词试试吧",no_result_remind_icon:"http://p0.meituan.net/scarlett/ece8236ba350155ea054dfb4ad9eaadb173951.png"},layout_info:null,union_id:"noresult_module",place_holder:0},SG_MACH_WHITE_LIST:_,MODULE_WHITE_LIST:["wm_search_header_no_result","wm_search_fullpage_no_result","wm_search_query_correct","supermarket-search-poi","wm_search_recommend_header","searchPage_addressBar","wm_shangou_search_sort_filter_bar","sg_search_no_result_recommend","supermarket-search-user-promotion-filter","supermarket-search-product-v2","supermarket-over-page-search","supermarket-search-second-search","supermarket-search-drop-down-filter","supermarket-search-second-text-search","supermarket-search-product-flower","wm_search_forbidden"].concat(e(_.HEADER_LIST),["wm_search_poi_template","wm_search_feed_product_template"]),POI_USELESS_FIELD:",simple_name,kano_tag,three_month_saled,three_month_saled_content,distance_tip,poi_type_icon_text,poi_type_icon_type,original_delivery_type,delivery_type_icon,simple_shipping_fee_tip,shipping_fee,min_price,average_price_tip,self_delivery_icon,story_icon,is_favorite,third_category,closing_tips_prefix,biz_type,only_self_delivery,trade_area,poi_recommend_pic_url,distance_display_control,insuranceSet,shipping_time,city_location_name,super_drugstore,additional_info,biz_org_code,need_through_shipping,log_field,label_info,poi_extend_status,poi_extend_status_desc,container_template,special_stid,ad_attr,ad_mark_type,goods_pack_price,goods_pack_origin_price,primitiveDistance,ontime_icon,comment_num_text,recommend_code,is_recommend_poi,opening_number,recommend_level_list,recommend_level_type,use_poi_tags_field,usable_sku_count,is_nearby_poi,new_poi_card,quality_assurance_info,brand_id,buz_type,purchased_type,show_poi_entry,business_type,is_poi_marketing_new_style,product_size,source_type,rank_label_info,city_delivery_desc,self_delivery_desc,paotui_entrance,search_recommend_reason,ugc_recommend_reason,search_poi_track,search_hot_fix_track_map,shipping_fee_tip_highlight,",POI_PRODUCT_USELESS_FIELD:",product_sku_id,wm_poi_id,poi_id_str,month_sales,praise_content,product_label_picture_list,log_field,",SEARCH_PAGE_STATE:a,MODULE_ID_LIST:{ProductItemCard:["productlist_module_feed","productlist_module_cascade","channel_search_product"],PoiItemCard:["poilist_module_cate","poilist_module_poi","channel_search_poi"]},SEARCH_FIXED_TYPE:t,ALADDIN_CARD_TEMPLATE_ID:r};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/js/guide-common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../adapter/index.js"),a=require("../../../utils/find-index.js"),s=require("../../../constants.js").KEY_HISTORY_LABELS,u={labels:[],getAsync:function(){var e=this;return n(r().mark((function t(){var n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.Storage.getStorage(s);case 2:if(!((n=t.sent)instanceof Array)){t.next=6;break}return e.labels=n,t.abrupt("return",n);case 6:return t.abrupt("return",e.labels);case 7:case"end":return t.stop()}}),t)})))()},get:function(){return this.labels},add:function(e){var t=this.labels,r=a(t,(function(t){return t.label_name===e.label_name}));return 0===r||(t=-1===r?[e].concat(t):[t[r]].concat(t.slice(0,r),t.slice(r+1)),i.Storage.setStorage(s,t,!0),this.labels=t),t},clear:function(){var e=[];return this.labels=[],i.Storage.setStorage(s,e,!0),e}},o=function(){function r(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.inputDelay,i=t.onInput,a=t.onSuggest;e(this,r),this.state="init",this.keyword="",this.to=-1,this.inputDelay=100,this.onInput=null,this.onSuggest=null,this.onInput=i,this.inputDelay=n,this.onSuggest=a}return t(r,[{key:"input",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(clearTimeout(this.to),!(t=(t||"").replace(/(^\s+)|(\s+$)/g,""))||t!==this.keyword)return this.keyword=t,this.to=setTimeout((function(){e.onSuggest()}),this.inputDelay),t?void 0:t}},{key:"search",value:function(e){clearTimeout(this.to),this.state="search",this.keyword=e}},{key:"reset",value:function(){this.state="init",this.keyword=""}},{key:"getKeyword",value:function(){return this.keyword}},{key:"getState",value:function(){return this.state}},{key:"destroy",value:function(){clearTimeout(this.to)}}]),r}(),l=function(){function r(){e(this,r),this.t=0}return t(r,[{key:"get",value:function(){return this.add()}},{key:"valid",value:function(e){return this.t===e}},{key:"add",value:function(){var e=this.t,t=e+1;return t===e&&(t=0),this.t=t,t}},{key:"cancel",value:function(){return this.add()}}]),r}(),c={12e3:11e3,12001:11001,12002:11002};module.exports={HistoryLabelsManager:u,highLightName:function(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=e,n=[];r;){for(var i=1/0,a="",s=t.length-1;s>-1;--s){var u=t[s],o=r.indexOf(u);-1!==o&&o<i&&(i=o,a=u)}if(a){var l=a,c=l.length,h=r.slice(0,i),g=r.slice(i,i+c);h&&n.push({name:h,highLight:!1}),n.push({name:g,highLight:!0}),r=r.slice(i+c)}else n.push({name:r,highLight:!1}),r=""}return n},SearchManager:o,Ticket:l,updateSuggestGlobalId:function(){var e=String(Date.now()).substr(4);try{var t=i.Storage.getStorageSync("UUID");return t?"".concat(e).concat(t):e}catch(t){return e}},getQwTypeId:function(e){return c[e]||e}};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/js/guide-common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/js/new-process-sort-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=e(require("../../../utils/business/errorInfoReport.js"));exports.default=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(!e||!e.sort_list||0===e.sort_list.length)return r.default.reportErrorInfo("index-sortBar-noData","-sortData为空"),null;var o={keyWordOne:null,keyWordTwo:null,keyWordThree:null,open:!1,currentKeyWordIndex:0,currentSortListItemIndex:0,sortList:[]};return e.sort_list.forEach((function(e){if(e){e.code===t&&(o.keyWordOne=e,o.keyWordOne.text=e.name);var r=e;r.text=e.name,o.sortList.push(r)}})),o.keyWordOne||o.keyWordTwo||o.keyWordThree?o:(r.default.reportErrorInfo("index-sortBar-noData",JSON.stringify(o)),null)};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/js/new-process-sort-info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/js/search-param.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/createClass"),i=require("../../../@babel/runtime/helpers/classCallCheck"),t=new(e((function e(){i(this,e),this.searchMode=void 0,this.keyword=void 0,this.entranceId=void 0,this.categoryType=void 0,this.subCategoryType=void 0,this.templateDetail=void 0})));module.exports=t;
},{isPage:false,isComponent:false,currentFile:'package/channel-search/js/search-param.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/defineProperty"),e=require("../../utils/object-assign.js"),t=require("../../utils/lx.js"),o=require("../../utils/store-search-statistics-util.js"),d=require("../../utils/get-poi-id.js"),s=12001,_=12002,l=12004,a=12005,r=i(i(i({},12e3,11e3),s,11001),_,11002),c=i(i({},a,1),l,2),g={hasProdList:function(i){return i&&i.length?1:0},getQwTypeId:function(i){return r[i]||i},getWordType:function(i){return c[i]||3},getActId:function(i){return JSON.stringify(i.map((function(i){return i.type||""})))},_lxLocation:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"view",e=arguments.length>1?arguments[1]:void 0,t=arguments.length>2?arguments[2]:void 0,d=this.category_type,s=this.globalId,_=this.search_source,l=t||{},a=l.keyword,r=l.search_log_Id;this.lxMge[i]({val_bid:e,cat_id:d,stid:o.commonParams.stid,search_source:_||0,keyword:a,media_type:1,search_log_id:r,search_global_id:s})},lxLocationView:function(i){this._lxLocation("view","b_waimai_f6mznhgc_mv",i)},lxLocationClick:function(i){this._lxLocation("click","b_waimai_f6mznhgc_mc",i)},lxSearchResultView:function(i){var e=i.search_log_Id,t=i.templateType,d=i.isSecondResult,s=i.secondSource,_=void 0===s?0:s,l=i.shareStatus,a=void 0===l?0:l;this.lxMge.view(o.appendCommonParams({val_bid:"b_oLsKJ",search_log_id:e,picture_pattern:2===t?1:0,is_second_result:d,template_id:t,second_search_source:_,share_status:a}))},lxSugClick:function(i,e){var t=i.type,o=void 0===t?"":t,s=i.wm_poi_id,_=void 0===s?"":s,l=i.poi_id_str,a=void 0===l?"":l,r=i.suggest_global_id,c=void 0===r?"":r,g=i.suggest_log_id,n=void 0===g?"":g,v=this.data,u=v.tgt_stids,p=void 0===u?"":u,h=v.terms,w=(void 0===h?[]:h)[0]||"";this.lxMge.click({val_bid:"b_HPP0w",stid:p,poi_id:d(_,a),keyword:w,qw_type_id:this.getQwTypeId(o),suggest_global_id:c,suggest_log_id:n,word_index:e||0,input_word:w})},lxSugView:function(i,e,t){var o=i.type,s=void 0===o?"":o,_=i.wm_poi_id,l=void 0===_?"":_,a=i.poi_id_str,r=void 0===a?"":a,c=i.suggest_global_id,g=void 0===c?"":c,n=i.suggest_log_id,v=void 0===n?"":n,u=t.tgt_stids,p=void 0===u?"":u,h=t.terms,w=(void 0===h?[]:h)[0]||"";this.lxMge.view({val_bid:"b_4zRnQ",stid:p,poi_id:d(l,r),keyword:w,qw_type_id:this.getQwTypeId(s),suggest_global_id:g,suggest_log_id:v,word_index:e||0,input_word:w})},lxSugResultView:function(i,e){var t=i.suggest_global_id,o=void 0===t?"":t,d=i.suggest_log_id,s=void 0===d?"":d,_=e.tgt_stids,l=void 0===_?"":_;this.lxMge.view({val_bid:"b_vGD4S",stid:l,suggest_global_id:o,suggest_log_id:s})},lxHisClick:function(i){var e=i.label_type,t=void 0===e?"":e,s=i.search_keyword,_=void 0===s?"":s,l=i.wm_poi_id,a=void 0===l?0:l,r=i.poi_id_str,c=void 0===r?"":r,g=i.index,n=void 0===g?0:g,v=i.tgt_stids,u=void 0===v?"":v;this.lxMge.click({val_bid:"b_0ugD5",cat_id:this.category_type,qw_type_id:this.getQwTypeId(t),keyword:_,poi_id:d(a,c),tgt_stids:o.commonParams.stid||u,index:n})},lxHisView:function(i){var e=i.label_type,t=void 0===e?"":e,o=i.search_keyword,s=void 0===o?"":o,_=i.wm_poi_id,l=void 0===_?0:_,a=i.poi_id_str,r=void 0===a?"":a;this.lxMge.view({val_bid:"b_0uLTG",qw_type_id:this.getQwTypeId(t),keyword:s,poi_id:d(l,r)})},lxHotClick:function(i){var e=this.data,t=e.scene_type,o=void 0===t?"":t,s=e.labels_tgt_stids,_=void 0===s?"":s,l=i.search_keyword,a=void 0===l?"":l,r=i.wm_poi_id,c=void 0===r?0:r,g=i.poi_id_str,n=void 0===g?"":g,v=i.label_type,u=void 0===v?"":v,p=i.label_name,h=void 0===p?"":p;this.lxMge.view({val_bid:"b_ycerp",label_word:h,stid:_,keyword:a,word_type:this.getWordType(u),poi_id:d(c,n),is_travel:o})},lxHotView:function(i,e){var t=i.scene_type,o=void 0===t?"":t,s=i.labels_tgt_stids,_=void 0===s?"":s,l=e.search_keyword,a=void 0===l?"":l,r=e.wm_poi_id,c=void 0===r?0:r,g=e.poi_id_str,n=void 0===g?"":g,v=e.label_type,u=void 0===v?"":v,p=e.label_name,h=void 0===p?"":p;this.lxMge.view({val_bid:"b_xVaXG",label_word:h,stid:_,keyword:a,word_type:this.getWordType(u),poi_id:d(c,n),is_travel:o})},lxSearchClick:function(i){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",t=arguments.length>2?arguments[2]:void 0,o=this.data,d=o.keywordLabel,s=o.labels_tgt_stids,l=o.scene_type,a=this.search_source;this.lxMge.click({val_bid:"b_G73OZ",label_word:d,qw_type_id:r[_],label_type:i?"-999":"",keyword:e||d,default_stid:s||"",is_travel:l||"",click_type:t,utm_source:this.utm_source,src_page:this.src_page,category_type:this.category_type,search_source:a})},lxSortView:function(i){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"b_KnLVX",t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"view",d=i.codes,s=void 0===d?"":d,_=i.search_keyword,l=void 0===_?"":_,a=i.tgt_stids,r=void 0===a?"":a,c=i.label_name,g=void 0===c?"":c,n=i.search_log_id,v=void 0===n?"":n;this.lxMge[t]({val_bid:e,type:1,custom:{codes:s,search_keyword:l,src_page:this.src_page,tgt_stids:o.commonParams.stid||r,label_name:g,search_log_id:v,search_global_id:this.globalId}})},lxSortClick:function(i){this.lxSortView(i,"b_FLgH0","click")},lxMedicineGuideView:function(){this.lxMge.view({val_bid:"b_waimai_gbqvlemb_mv"})},lxView:function(i){this.lxMge.view(o.appendCommonParams(i))},lxClick:function(i){this.lxMge.click(o.appendCommonParams(i))}};module.exports=function(i){return e(i,g,t),i};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/template/search-header-noresultfull/search-header-noresultfull.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../adapter/index.js"),t=require("../../../../utils/param.js"),r=require("../../constants.js"),n=require("../../../../utils/object-assign.js"),a=e.wxAPI.redirectTo,c={_onResultFullClick:function(){this.resetFilterEvent(null)},_onResultSearchFullClick:function(e){var n=e.currentTarget.dataset.result||"";if(Number(this.data.searchIntent)===r.SEARCH_INTENT_DRUG){var c="category_type=".concat((0,t.getQueryString)(n,"category_type"),"&navigate_type=").concat((0,t.getQueryString)(n,"navigate_type"));c+="&sec_cat_id=".concat((0,t.getQueryString)(n,"sec_cat_id"),"&keyword=").concat(encodeURIComponent((0,t.getQueryString)(decodeURIComponent(n),"query")),"&auto_search=true"),a({url:"/sub-drug/search-new/search?".concat(c)})}}};module.exports=function(e){return n(e,c),e};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/template/search-header-noresultfull/search-header-noresultfull.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/channel-search/template/search-recommend-poi/search-recommend-poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../adapter/index.js"),e=require("../../../../utils/object-assign.js"),_=require("../../constants.js").PRODUCT_SHOW_TYPE_NONE,t=require("../../../../utils/get-poi-id.js"),s=i.wxAPI.navigateTo,o={convertDynamicTags:function(i){if(i&&i.poi_tags&&i.poi_tags.length){var e=[];i.poi_tags.map((function(i){var _=i.sub_tags&&i.sub_tags[0];return _&&e.push({content:_.text,content_color:_.text_color,label_frame_color:i.border_color}),i})),i.dynamicTags=e}},onPoiView:function(i){var e=i.currentTarget.dataset.poi;this.lxView({val_bid:"b_waimai_sg_y11893jp_mv",search_log_id:e.search_log_id,poi_id:t(e.id,e.poi_id_str),item_index:e.index,is_have_sku:e.product_list&&e.product_list.length&&e.product_show_type!==_?1:0,distance:e.distance,min_total:e.min_price_tip,delivery_fee:e.shipping_fee_tip,status:e.status,ship_type:e.delivery_type,region:e.region_id,poi_sales:e.month_sales_tip,poi_label:e.label_on_poi_name&&1===e.label_on_poi_name.type?1:-999})},onPoiClick:function(i){var e=i.currentTarget.dataset.poi;this.lxClick({val_bid:"b_waimai_sg_y11893jp_mc",search_log_id:e.search_log_id,poi_id:t(e.id,e.poi_id_str),item_index:e.index,is_have_sku:e.product_list&&e.product_list.length&&e.product_show_type!==_?1:0,distance:e.distance,min_total:e.min_price_tip,delivery_fee:e.shipping_fee_tip,status:e.status,ship_type:e.delivery_type,region:e.region_id,poi_sales:e.month_sales_tip,poi_label:e.label_on_poi_name&&1===e.label_on_poi_name.type?1:-999});var o=e.scheme||"";o&&s({url:o})},onRecommendProductView:function(i){var e=i.currentTarget.dataset,_=e.poi,s=e.spu,o=e.spuIndex;_&&s&&this.lxView({val_bid:"b_waimai_sg_mxv3dt3h_mv",search_log_id:_.search_log_id,poi_id:t(s.wm_poi_id,_.poi_id_str),spu_id:s.product_spu_id,sku_id:s.product_sku_id,item_index:o,poi_index:_.index,distance:_.distance,min_total:_.min_price_tip,delivery_fee:_.shipping_fee_tip,status:_.status,ship_type:_.delivery_type,region:_.region_id,poi_sales:_.month_sales_tip,food_sales:s.month_saled_content,spu_label:s&&s.label_on_product_picture&&4===s.label_on_product_picture.type?1:-999,spu_type:1===s.pre_sale?2:-999})},onRecommendProductClick:function(i){var e=i.currentTarget.dataset,_=e.poi,o=e.spu,a=e.spuIndex,p=e.scheme;p&&s({url:p}),_&&o&&this.lxClick({val_bid:"b_waimai_sg_mxv3dt3h_mc",search_log_id:_.search_log_id,poi_id:t(o.wm_poi_id,_.poi_id_str),spu_id:o.product_spu_id,sku_id:o.product_sku_id,item_index:a,poi_index:_.index,distance:_.distance,min_total:_.min_price_tip,delivery_fee:_.shipping_fee_tip,status:_.status,ship_type:_.delivery_type,region:_.region_id,poi_sales:_.month_sales_tip,food_sales:o.month_saled_content,spu_label:o&&o.label_on_product_picture&&4===o.label_on_product_picture.type?1:-999,spu_type:1===o.pre_sale?2:-999})},onClickMore:function(i){var e=i.currentTarget.dataset.poi,_=void 0===e?"":e;if(_&&_.scheme){var t=_.scheme||"";t&&s({url:t})}}};module.exports=function(i){return e(i,o),i};
},{isPage:false,isComponent:false,currentFile:'package/channel-search/template/search-recommend-poi/search-recommend-poi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/goods-details-dynamic/data-processor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports._getProductCouponsInfo=exports.DataProcessor=void 0;var e=require("../../@babel/runtime/helpers/classCallCheck"),n=require("../../@babel/runtime/helpers/createClass"),i=t(require("../utils/isShowRise.js")),r="",o=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],n=[];return t&&t.length?n=t.filter((function(t){return!!t})).map((function(t){var e=t;return e.indexOf(".webp")>-1&&(e=e.slice(0,e.length-5)),e})):e&&e.length&&(n=e.filter((function(t){return!!t})).map((function(t){var e=t.picture;return e.indexOf(".webp")>-1&&(e=e.slice(0,e.length-5)),e})).filter((function(t){return!!t}))),n},u=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];if(!e||!e.length)return r="","";if(e.length>1)return r=(0,i.default)(e),"";if(6===t)return"";var n=e[0];return n&&n.origin_price>0&&n.origin_price!==n.price?n.origin_price:(r="","")},c=exports._getProductCouponsInfo=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t&&t.coupons&&t.coupons.length?t.coupons.filter((function(t){return!!t})).map((function(t){var e="领";return t.coupon_status-0==0?t.coupon_type-0==3&&(e="商品券"):t.coupon_status-0==1?e="已领":t.coupon_status-0==4&&(e="抢光"),Object.assign(t,{desc:t.new_limit_price,type:e,condition:t.coupon_status,isDetail:!0})})):[]},s=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length?t.filter((function(t){return!!t})).map((function(t){return{tagIcon:t.icon_url,desc:t.activity_text,schemeUrl:t.scheme_url,act_type:t.activity_type}})):[]},a=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length?t.filter((function(t){return!!t})).map((function(t){return{key:t.fieldName,value:t.value}})):[]},l=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length?t.filter((function(t){return!!t})).map((function(t){return{key:t.cn_name,value:t.value}})):[]},p=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length?t.filter((function(t){return!!t})).map((function(t){return{pictureUrl:t.picture_url,width:t.width,height:t.height}})):[]},d=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t&&1!==!t.type&&t.contents&&t.contents.length?t.contents.filter((function(t){return!!t})).map((function(t){var e=t;return e.indexOf(".webp")>-1&&(e=e.slice(0,e.length-5)),e})):[]},f=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.name,n=t.min_price,i=t.unit,c=t.month_saled,s=t.month_saled_content,a=t.status,l=t.promotion,p=t.pictures,d=t.skus,f=t.unify_price,_=t.activity_type,g=t.price_description,v=t.team_like_act_info;return{title:e,images:o(p,d),monthlySale:c,month_saled_content:s,goodsNum:0,currentPrice:n,unit:i,originalPrice:u(_,d),unifyPrice:f,rise:r,condition:a,discountIcon:l?l.label_pic:"",discount:l?l.promotion_text:"",priceDescription:g||"",team_like_act_info:v}},_=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.standard_productinfo_list,n=t.description,i=t.activity_infos,r=t.delivery_info,o=t.pic_content,u=t.product_coupon_Info;return Object.assign(f(t),{coupons:c(u),activities:s(i),deliveryType:r?r.delivery_tag:"",deliveryText:r?r.delivery_content:"",goodsProps:a(e),goodsDescribe:n,detailsImages:d(o)})},g=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.spec,n=t.description,i=t.drug_desc_beans,r=t.inquiry_description,o=t.activity_infos,u=t.is_prescription,c=void 0!==u&&u,a=t.product_label_picture_list,d=void 0===a?[]:a;return Object.assign(f(t),{drugSpec:e,drugDesc:n,drugProps:l(i),inquiryDescription:r,activities:s(o),is_prescription:c,drugMedicineIcons:p(d)})};exports.DataProcessor=function(){function t(n){e(this,t),this.isDrug=n,this.data=null,this.originData=null}return n(t,[{key:"process",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this.originData=t,this.data=this.isDrug?g(t):_(t),this.data}}]),t}();
},{isPage:false,isComponent:false,currentFile:'package/goods-details-dynamic/data-processor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/goods-details-dynamic/goods-detail-log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/business/newOwlErrorManager.js"),i=require("../../adapter/index.js");module.exports={__logViewNonsale:function(t){var i=t.index,o=t.item;try{var s=this.data,e=s.poiId,a=s.poi_id_str,r=s.cartCountMap,d={spu_id:o.id,sku_id:o.skus[0].id,item_num:r[o.id]||0,item_status:o.status,stock:o.skus[0].real_stock};this.lxShowNonsaleModal(e,i,d,a)}catch(t){console.error(t)}},__logClickAddFood:function(o,s,e,a){try{var r=this.data,d=r.poiId,_=r.poi_id_str,u=r.cartCountMap,c=r.showFixed,p=(0,i.getStore)().getState().poi.skuMap[o]||{},n={spu_id:s,sku_id:o,item_num:u[s]||0,item_status:p.status,stock:p.real_stock};"detail-item"===a&&(n.position=c?1:0),this.lxClickAddFood(d,e,n,a,_),t.owlErrorManager.append({pageComponent:"restaurant",action:"clickAddFood",extroInfo:{poi_id:d,spu_id:s,sku_id:o}})}catch(t){console.error(t)}},__logClickAddLimit:function(t,o,s,e){try{var a=this.data,r=a.poiId,d=a.poi_id_str,_=a.cartCountMap,u=(0,i.getStore)().getState().poi.skuMap,c={spu_id:o,sku_id:t,item_num:_[o]||0,item_status:u[t].status,stock:u[t].real_stock};this.lxClickAddLimit(r,s,c,e,d)}catch(t){console.error(t)}},__logViewStockToast:function(t,o,s){try{var e=this.data,a=e.poiId,r=e.poi_id_str,d=e.cartCountMap,_=(0,i.getStore)().getState().poi.skuMap,u={spu_id:o,sku_id:t,item_num:d[t]||0,item_status:_[t].status,stock:_[t].real_stock};this.lxViewStockToast(a,s,u,r)}catch(t){console.error(t)}},__logClickDelFood:function(o,s,e,a){try{var r=this.data,d=r.poiId,_=r.poi_id_str,u=r.cartCountMap,c=r.showFixed,p=(0,i.getStore)().getState().poi.skuMap,n={spu_id:s,sku_id:o,item_num:u[o]||0,item_status:p[o].status,stock:p[o].real_stock};"detail-item"===a&&(n.position=c?1:0),this.lxClickDelFood(d,e,n,a,_),t.owlErrorManager.append({pageComponent:"restaurant",action:"clickDelFood",extroInfo:{poi_id:d,spu_id:s,sku_id:o}})}catch(t){console.error(t)}},__logViewRelatedSpu:function(t,i){try{var o=this.data,s=o.poiId,e=o.poi_id_str;this.lxViewRelatedSpu({poi_id:s,poi_id_str:e,index:i.index,data:{refer_spu_id:t,product_id:i.spu_id}})}catch(t){console.error(t)}},__logClickRelatedSpu:function(t,i){try{var o=this.data,s=o.poiId,e=o.poi_id_str;this.lxClickRelatedSpu({poi_id:s,poi_id_str:e,index:i.index,data:{refer_spu_id:t,product_id:i.spu_id}})}catch(t){console.error(t)}}};
},{isPage:false,isComponent:false,currentFile:'package/goods-details-dynamic/goods-detail-log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/goods-details-dynamic/goods-details-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),e=require("../../@babel/runtime/helpers/classCallCheck"),r=require("../../@babel/runtime/helpers/createClass"),s=require("../../api/index.js"),a=s.drugInfo;exports.default=function(){function u(t){var i=t.poiId,r=t.spuId,s=t.skuId,a=t.spuTag,n=t.activityTag,o=t.poiStatus,p=t.isDrug,c=t.share_activity_uuid,h=t.poi_id_str,d=void 0===h?"":h,_=t.team_id;e(this,u),this.poiId=i,this.poi_id_str=d,this.spuId=r,this.skuId=s,this.spuTag=a,this.activityTag=n,this.poiStatus=o,this.isDrug=p,this.share_activity_uuid=c,this.team_id=_}var n,o,p;return r(u,[{key:"update",value:function(t){var i=this;t&&Object.keys(t).forEach((function(e){i[e]=t[e]}))}},{key:"getProductInfo",value:(p=i(t().mark((function i(e){var r,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=this.isDrug?a:s.productInfoV2,u={wm_poi_id:this.poiId,poi_id_str:this.poi_id_str||"",spu_id:this.spuId,share_activity_uuid:this.share_activity_uuid,team_id:this.team_id},this.isDrug||Object.assign(u,{sku_id:this.skuId,spu_tag:this.spuTag,activity_tag:this.activityTag,extra:JSON.stringify(e)}),t.prev=3,t.t0=Object,t.t1={id:this.spuId,spu_tag:this.spuTag,activity_tag:this.activityTag,poiStatus:this.poiStatus,attrs:[]},t.next=8,r(u);case 8:return t.t2=t.sent,t.abrupt("return",t.t0.assign.call(t.t0,t.t1,t.t2));case 12:throw t.prev=12,t.t3=t.catch(3),t.t3;case 15:case"end":return t.stop()}}),i,this,[[3,12]])}))),function(t){return p.apply(this,arguments)})},{key:"getPoiInfo",value:(o=i(t().mark((function i(e){var r,a,u,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.trace_tag,a=e.share_product_info,u=e.team_id,n={wm_poi_id:this.poiId,poi_id_str:this.poi_id_str,trace_tag:r,share_product_info:a,team_id:u},t.next=4,(0,s.poiFood)(n);case 4:return o=t.sent,t.abrupt("return",o);case 6:case"end":return t.stop()}}),i,this)}))),function(t){return o.apply(this,arguments)})},{key:"toSendShareCoupon",value:(n=i(t().mark((function i(e){var r,a,u,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.sharerToken,a=e.sharerUserId,u={shareActivityUuid:this.share_activity_uuid,spuId:this.spuId,sharerToken:r,sharerUserId:a},t.next=4,(0,s.sendsharecoupon)(u);case 4:return n=t.sent,t.abrupt("return",n);case 6:case"end":return t.stop()}}),i,this)}))),function(t){return n.apply(this,arguments)})}]),u}();
},{isPage:false,isComponent:false,currentFile:'package/goods-details-dynamic/goods-details-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/goods-details-dynamic/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../wmfe-ad-report/ReportType.js"),a=require("../../wmfe-ad-report/reportAdEvent.js"),t=require("../../api/analytics.js").event,_=require("../../utils/get-poi-id.js");module.exports={lxClickAddFood:function(d,o,l,s){var p=this,c=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",n="",r=[],b="";switch(s){case"spu-item":n="b_3ibygi47";break;case"product-info":n="b_p0w1fwdq";break;case"modal-food":n="b_waimai_ciy9x0hc_mc";break;case"detail-item":r="b_waimai_asdkvev4_mc"===(n=l.item_num>0?"b_waimai_5xy2x7o0_mc":"b_waimai_asdkvev4_mc")?[e.ReportType.clickLx]:[],b="b_waimai_asdkvev4_mc"===n?e.AdParamType.NoCharge:"";break;default:n=""}if(setTimeout((function(){p.__logFoodConutUnitShow(s)}),0),n){var u={poi_id:_(d,c),index:o,custom:i({},l)};r&&r.length>0&&(u=(0,a.reportAdEvent)({bid:n,lab:u,ad_info:this.data.ad_info,type:r,adParamType:b})),t({event_type:"click",val_bid:n,val_lab:u})}},lxViewStockToast:function(e,a,d){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";t({event_type:"view",val_bid:"b_4gdzzzp8",val_lab:{poi_id:_(e,o),index:a,custom:i({},d)}})},lxClickAddLimit:function(e,a,d,o){var l=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",s="";switch(o){case"spu-item":s="b_gynx04mp";break;case"product-info":s="b_pid4yaik";break;case"modal-food":s="b_waimai_bhxwr137_mv";break;case"cart-list":s="b_ems7ymlf";break;case"cart-more":s="b_259dkjsg";break;case"detail-item":s="b_waimai_bhxwr137_mv";break;default:s=""}t({event_type:"view",val_bid:s,val_lab:{poi_id:_(e,l),index:a,custom:i({},d)}})},lxClickDelFood:function(e,a,d,o){var l=this,s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",p="";switch(o){case"spu-item":p="b_2pqeky5r";break;case"product-info":p="b_8hfn067a";break;case"modal-food":p="b_waimai_e4vjgha4_mc";break;case"detail-item":p="b_waimai_huaesm8d_mc";break;default:p=""}setTimeout((function(){l.__logFoodConutUnitShow(o)}),0),p&&t({event_type:"click",val_bid:p,val_lab:{poi_id:_(e,s),index:a,custom:i({},d)}})},__logClickImmediateBuy:function(i){var e=(this.data.poiData||{}).poi_info,a=e&&e.poi_domain_type||0,d=i.skus[0]||{},o=d.supply_poi_sku||{},l=o.supply_poi_id_str,s=o.supply_spu_id,p=o.supply_sku_id;t({event_type:"click",val_bid:"b_waimai_6s71b3er_mc",val_lab:{poi_id:_(this.poiId,this.poi_id_str),spu_id:i.id,sku_id:d.id,button_name:6===i.sale_type?"立即购买":"预定",is_collection_store:a,supplier_poi_id:l,supplier_spu_id:s,supplier_sku_id:p}})},lxShowNonsaleModal:function(e,a,d){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";t({event_type:"view",val_bid:"b_bcgx3qzj",val_lab:{poi_id:_(e,o),index:a,custom:i({},d)}})},lxViewModalFood:function(e,a,d){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";t({event_type:"view",val_bid:"b_uatc5s7h",val_lab:{poi_id:_(e,o),index:a,custom:i({},d)}})},lxViewRelatedSpu:function(e){var a=e.stid,d=e.poi_id,o=e.poi_id_str,l=e.index,s=e.data;t({event_type:"view",val_bid:"b_36mj5ket",val_lab:{poi_id:_(d,o),index:l,stid:a,custom:i({},s)}})},lxClickRelatedSpu:function(e){var a=e.stid,d=e.poi_id,o=e.poi_id_str,l=e.index,s=e.data;t({event_type:"click",val_bid:"b_iwx3hv55",val_lab:{stid:a,poi_id:_(d,o),index:l,custom:i({},s)}})}};
},{isPage:false,isComponent:false,currentFile:'package/goods-details-dynamic/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/components/activity-pop/activity-pop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../utils/object-assign.js"),a=require("../../../../api/index.js").orderInfoActPop,n={loadShareCouponSwitch:function(){var r=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,a({orderId:r.view_id});case 3:n=e.sent,r.activityInfo=n.pos_datas[0].pos_data,r.setData({showActivityPop:!0,activityPopData:n}),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(0),console.log("=订单后弹窗error",e.t0);case 11:case"end":return e.stop()}}),t,null,[[0,8]])})))()},_onShareAppMessageFromActivityPop:function(e){if("button"===e.from&&"activity-pop-share"===(e.target.dataset||{}).buttonkey){var t=this.activityInfo,r=t.share_image;return{title:t.share_text,imageUrl:r||"http://p0.meituan.net/codeman/a1e66280f23ab6aaefe29d86bfbc6601116200.png",path:t.share_url_key}}return null}};module.exports=function(e){return e=r(e,n)};
},{isPage:false,isComponent:false,currentFile:'package/order-info/components/activity-pop/activity-pop.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/components/drug-recommend-module/get-labels.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){var t="";if(e){var r=e.sub_tags||[];r.length&&r.forEach((function(e){e.text&&(t=e.text)}))}return t};module.exports={_getDrugLabelText:e,_setDrugLabels:function(t,r,a,o){(t||[]).length&&t.forEach((function(t){var n="",l=t.sub_tags||[];l.length&&(n=l[0].kano_label_id);var c=String(n);"525"===c?"recommend"===a?r.products[o].lowPriceLabel=e(t):"more"===a&&(r.lowPriceLabel=e(t)):"526"===c&&("recommend"===a?r.products[o].fastLabel=e(t):"more"===a&&(r.fastLabel=e(t)))}))}};
},{isPage:false,isComponent:false,currentFile:'package/order-info/components/drug-recommend-module/get-labels.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={ORDER_ID_LIST:"orderIdList",PAY_STATUS:{PAY_ON_RECEIVE:0,WAIT_PAY:1,IN_PAY:2,PAY_SUCCESS:3,PAY_FAIL:4,APPLY_REFUND:5,COMFIRM_REFUND:6,REFUND_REFUND:7,REFUND_SUCCESS:8,REFUND_FAILED:9},SOURCE_FROM_MAP:{ORDER_INFO_BTN:"_orderinfo_button",ORDER_INFO_MODAL:"_orderinfo_popup",CHANNEL_PAGE_BANNER:"_channelpage_banner"},PLATFORM_MAP:{sub_meituan:"meituan",sub_waimai:"waimai",main:"shangou"}};
},{isPage:false,isComponent:false,currentFile:'package/order-info/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/drug-strict.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(t){Object.assign(t.data,{discountsDescScheme:{title:"好药严选",content:""},pickerShow:!1}),Object.assign(t,{onStrictRuleClick:function(t){var e=t.currentTarget.dataset;this.setData({pickerShow:!0,discountsDescScheme:{title:"好药严选",content:e.scheme}})},handleClosePicker:function(){this.setData({pickerShow:!1})}})};
},{isPage:false,isComponent:false,currentFile:'package/order-info/drug-strict.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/interopRequireDefault").default,_=require("../../@babel/runtime/helpers/objectSpread2"),e=i(require("../../utils/get-poi-id.js")),d=require("../../utils/object-assign.js"),l={lxMapClick:function(){this.lxMge.click({val_bid:"b_eyViQ",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxMapView:function(i){!this.showMap&&i&&this.lxMge.view({val_bid:"b_0rOwO",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxOrderShopView:function(){this.lxMge.view({val_bid:"b_rww3xjsy",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxOrderShopClick:function(){this.lxMge.click({val_bid:"b_ILLpm",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxOneMoreAgainClick:function(){this.lxMge.click({val_bid:"b_Y8pXD",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxOrderFoodListClick:function(){this.lxMge.click({val_bid:"b_3nzzrujj",poi_id:(0,e.default)(this.wm_poi_id,this.poi_id_str)||""})},lxDrugRecommendPoiClick:function(i,_){this.lxMge.click({val_bid:"b_waimai_mrbivl6m_mc",poi_id:i,order_id:_})},lxDrugRecommendSpuClick:function(i,_,e,d){this.lxMge.click({val_bid:"b_waimai_ogj2kkzp_mc",poi_id:i,spu_id:_,upc_code:e,order_id:d})},lxDrugRecommendBuylick:function(i,_,e,d){this.lxMge.click({val_bid:"b_waimai_fweywc54_mc",poi_id:i,spu_id:_,sku_id:e,order_id:d})},lxDrugRecommendMoreClick:function(i,_,e,d){this.lxMge.click({val_bid:"b_waimai_x3n4ryy8_mc",poi_id:i,spu_id:_,upc_code:e,order_id:d})},lxDrugRecommendView:function(i,_,e,d){this.lxMge.view({val_bid:"b_waimai_ogj2kkzp_mv",poi_id:i,spu_id:_,upc_code:e,order_id:d})},lxDrugRecommendModuleView:function(i,_,e){this.lxMge.view({val_bid:"b_waimai_s3jc6xw4_mv",poi_id:i,spu_id:_,order_id:e})},lxDrugRefundView:function(i){this.lxMge.view({val_bid:"b_waimai_pcx3kjjd_mv",custom:{order_id:i}})},lxDrugRefundClick:function(i){this.lxMge.click({val_bid:"b_waimai_pcx3kjjd_mc",custom:{order_id:i}})},lxDrugMoreClick:function(i,_,e,d,l,o){this.lxMge.click({val_bid:"b_waimai_ex7j3r9m_mc",poi_id:i,spu_id:_,sku_id:e,upc_code:d,order_id:l,product_index:o})},lxDrugMoreView:function(i,_,e,d,l,o){this.lxMge.view({val_bid:"b_waimai_ex7j3r9m_mv",poi_id:i,spu_id:_,sku_id:e,upc_code:d,order_id:l,product_index:o})},lxDrugQuestionnaireClick:function(i,_,e,d){this.lxMge.click({val_bid:"b_waimai_8fp0c9ns_mc",coupon_id:i,diversion_id:_,order_id:e,source_type:d})},lxDrugQuestionnaireView:function(i,_,e,d){this.lxMge.view({val_bid:"b_waimai_8fp0c9ns_mv",coupon_id:i,diversion_id:_,order_id:e,source_type:d})},_lxDrugRcordView:function(i){var _=i.button_code,e=i.order_id,d=i.order_status;this.lxMge.view({val_bid:"b_waimai_wcrr933q_mv",button_code:_,order_id:e,order_status:d})},_lxDrugRcordClick:function(i){var _=i.button_code,e=i.order_id,d=i.order_status;this.lxMge.click({val_bid:"b_waimai_wcrr933q_mc",button_code:_,order_id:e,order_status:d})},lxDrugSpecialApFeeView:function(i){var _=i.special_ap_fee[0].coupon_info,e=_&&_.product_id,d=_&&_.jump_text;this.lxMge.view({val_bid:"b_waimai_0o3sxog7_mv",health_type:101,order_id:i.id||"",poi_id:i.poi_id_str||i.wm_poi_id,saving_package_id:e||"",source_type:2016,status:d||""})},lxDrugSpecialApFeeClick:function(i){this.lxMge.click({val_bid:"b_waimai_0o3sxog7_mc",health_type:101,order_id:i.order_id||"",poi_id:i.poi_id,saving_package_id:i.saving_package_id||"",source_type:2016})},lxDrugSplitDialogView:function(i){this.lxMge.view("b_waimai_2g80s9oq_mv",{module_type:i.module_type})},lxDrugSplitDialogCancelOrderClick:function(i){this.lxMge.click("b_waimai_7gytf76v_mc",{order_view_id:i.order_id})},lxDrugSplitDialogPayOrderClick:function(){this.lxMge.click("b_waimai_s3042vzs_mc",{})},lxDrugSplitDialogCancelDialogClick:function(i){this.lxMge.click("b_waimai_yzw0u7gn_mc",{button_module_type:i.button_module_type})},lxHealthMemberModalView:function(i){this.lxMge.view("b_waimai_0zz9cwpo_mv",_({},i.detail.lxLab||{}))},lxHealthMemberModalBtnClick:function(i){this.lxMge.click("b_waimai_lcsbpbfp_mc",_({},i))},lxHealthMemberModalCloseClick:function(i){this.lxMge.click("b_waimai_uklbdhsf_mc",_({},i))},lxHealthMemberBtnView:function(i){this.lxMge.view("b_waimai_b6eifjrb_mv",{entrance_text:i})},lxHealthMemberBtnClick:function(i){this.lxMge.click("b_waimai_b6eifjrb_mc",{entrance_text:i})}};module.exports=function(i){return d(i,l),i};
},{isPage:false,isComponent:false,currentFile:'package/order-info/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/order-info/share-activity/share-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(){};
},{isPage:false,isComponent:false,currentFile:'package/order-info/share-activity/share-popup.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/other-pay/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../utils/object-assign.js"),t=require("../../utils/get-poi-id.js"),o={getReportInfo:function(){var i=this.poi_id,e=this.poi_id_str,o=this.order_view_id;return{poi_id:t(i,e),order_id:o}},lxLogGetOtherPayBtnView:function(){this.lxMge.view(i({val_bid:"b_waimai_5xxjgee8_mv"},this.getReportInfo()))},lxLogGetOtherPayBtnClick:function(){this.lxMge.click(i({val_bid:"b_waimai_5xxjgee8_mc"},this.getReportInfo()))},lxLogPayNowView:function(){this.lxMge.view(i({val_bid:"b_waimai_1sqtx6x5_mv"},this.getReportInfo()))},lxLogPayNowClick:function(){this.lxMge.click(i({val_bid:"b_waimai_1sqtx6x5_mc"},this.getReportInfo()))},lxLogGoIndexView:function(){this.lxMge.view(i({val_bid:"b_waimai_opv5mcrx_mv"},this.getReportInfo()))},lxLogGoIndexClick:function(){this.lxMge.click(i({val_bid:"b_waimai_opv5mcrx_mc"},this.getReportInfo()))}};module.exports=function(i){return e(i,o),i};
},{isPage:false,isComponent:false,currentFile:'package/other-pay/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/other-pay/timeCounter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../utils/object-assign.js"),o={startRemainingTimeTimer:function(){var n=this;this.countDownTimer=setTimeout((function(){!function o(){var t=(n.data.countDownTimeObj||n.countDownTimeObj).countDownTime;if(t&&!((t=n.countDownTimeToNumber(t))<=0)){var e=t-1>=0?t-1:0;if(e<=0)return n.loadAndRefresh(),void(n.countDownTimer&&clearTimeout(n.countDownTimer));var i=n.countDownTimeToTime(e);n.setData({countDownTimeObj:i}),n.countDownTimer=setTimeout((function(){o()}),1e3)}}()}),1e3)},countDownTimeToTime:function(n){var o="".concat(Math.floor(n/60)),t="".concat(n-60*o),e=o>9?o:"0".concat(o),i=t>9?t:"0".concat(t);return{mins:e,seconds:i,countDownTime:"".concat(e,":").concat(i)}},countDownTimeToNumber:function(n){var o=n.split(":");return 60*Number(o[0])+Number(o[1])}};module.exports=function(t){return n(t,o),t};
},{isPage:false,isComponent:false,currentFile:'package/other-pay/timeCounter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/preview/coupon-cash.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var o=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/toConsumableArray"),n=require("../../@babel/runtime/helpers/regeneratorRuntime"),p=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../adapter/index.js"),u=e(require("../../utils/business/errorInfoReport.js")),a=e(require("../../utils/object-assign.js")),c=e(require("../../utils/get-poi-id.js")),d=require("../../api/index.js"),s=require("../../utils/split-float.js"),_=require("../../utils/format-time.js"),l=require("../../api/analytics.js").event,h={tempSelectProductCoupon:{},selectProductCoupon:{},data:{tempPoicouponViewId:null,tempShippingCoupnViewId:null,poiHasSelected:{productCoupon:0,poiCoupon:0},bottom_tip:"",buzLine:""},poiCouponModalShown:!1,updateCashCoupon:function(){var e=arguments,o=this;return p(n().mark((function t(){var i,p,r,a,c,s,_,l,h,C,f,v;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.length>0&&void 0!==e[0]?e[0]:{},p=i.coupon,r=i.type,a=i.operate,c=i.index,s=o.tempSelectProductCoupon,_=o.data.drugPoiCouponMatrixA,t.prev=3,l=o.getCashCouponParams({couponType:r,coupon:p,operate:a,index:c}),u.default.raptorSetMetric("SGWXCouponsSelectUpdateApiStart",1),t.next=8,(0,d.poiCouponsUpdate)(l);case 8:h=t.sent,u.default.raptorSetMetric("SGWXCouponsSelectUpdateApiSuccess",1),C=h.poi_coupon_groups,f=h.callback_info,v=h.bottom_tip,o.order_call_back_info=f,o.poiCashCoupon=h,o.setData({poiCouponList:o.handleCouponCashData(C,"refresh"),bottom_tip:v||""},(function(){u.default.raptorSetMetric("SGWXCouponsSelectUpdateRenderSuccess",1)})),_&&3===r&&o.setData({drugActiveProductCouponViewId:"add"===a?p.poicoupon_view_id:null,"poiHasSelected.productCoupon":"add"===a?1:0}),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(3),console.log("error",t.t0),_&&3===r&&(o.tempSelectProductCoupon=s);case 21:case"end":return t.stop()}}),t,null,[[3,17]])})))()},copyProductCoupon:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0;return Object.keys(o).forEach((function(t){e[t]=o[t]?i(o[t]):[]})),e},getCashCouponParams:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.couponType,i=e.coupon,n=e.operate,p=e.index,u=this.orderSubmitArgs(),a=u.data,d=a.self_delivery_agree_selected,s=a.addr_longitude,_=a.house_number,h=a.privacy_selected,C=a.ahead_discount_time,f=a.diners_count,v=a.recipient_name,m=a.recipient_gender,S=a.addr_id,g=a.recipient_phone,P=a.preview_order_callback_info,b=a.business_type,w=a.shipping_coupon_view_id,y=a.caution,k=a.addr_latitude,x=a.recipient_address,I=a.hash_id,D=a.coupon_view_id,A=a.expected_arrival_time,M=a.submit_once_again,V=a.wm_order_pay_type,q=this.getSelectedAddr(),L=this.order_call_back_info,j=this.data,O=j.poi_id,G=j.poi_id_str,H=j.previewData,E=H.token,R=H.original_price,W=H.total,X=H.can_use_coupon_price,T=H.foodlist,z=j.drugPoiCouponMatrixA,N=(0,r.getStore)().getState(),U=N.user.user_id,J=[],F=[],B=[];T.forEach((function(e){var o=e.id,i=e.spu_id,n=e.count,p=e.original_price,r=e.attrs,u=t({},e);u.attrs=(r||[]).map((function(e){return e.id})),B.push(u),F.push({spu_id:i,num:n,original_price:p}),J.push(o)}));var K=this.data.tempPoicouponViewId,Q=this.tempSelectProductCoupon;if(3===o&&!z&&("add"===n&&(Q[i.type]?-1===Q[i.type].indexOf(i.poicoupon_view_id)&&Q[i.type].push(i.poicoupon_view_id):Q[i.type]=[i.poicoupon_view_id]),"remove"===n&&Q[i.type])){var Y=Q[i.type].indexOf(i.poicoupon_view_id);Y>-1&&Q[i.type].splice(Y,1)}if(1===o&&("add"===n&&(K=i.poicoupon_view_id),"remove"===n&&(K=null)),"add"===n&&!z){var Z=[this.data.poi_id,p,i.coupon_source>1?2:1],$=Z[0],ee=Z[1],oe=Z[2],te=(0,c.default)($,this.data.poi_id_str);l({event_type:"click",val_bid:"b_qtaocy56",val_lab:{poi_id:te,index:ee,custom:{coupon_source:oe}}})}if(this.tempSelectProductCoupon=Q,z&&3===o){var ie={};"add"===n&&(ie[i.type]=[i.poicoupon_view_id]),this.tempSelectProductCoupon=ie}this.setData({tempPoicouponViewId:K,"poiHasSelected.poiCoupon":K&&"0"!==K&&"-1"!==K?1:0});var ne,pe={page:0,page_size:0,user_id:U,phone:q&&q.phone||"",wm_poi_id:O,poi_id_str:G,order_token:E,original_price:R,wm_order_pay_type:V,total:W,business_type:b,activity_info_for_coupon:L?L.activity_info_for_coupon:"",can_use_coupon_price:X,biz_type:2,preview_order_callback_info:P,sku_id_string:JSON.stringify(J),product_string:JSON.stringify(F),addr_latitude:k,addr_longitude:s,recipient_name:v,recipient_address:x};if(z){var re=this.getSelectedProductCoupon(this.tempSelectProductCoupon||{});re&&re[0]&&re[0].coupon_view_id_list&&(ne=re[0].coupon_view_id_list[0])}var ue={self_delivery_agree_selected:d,addr_longitude:s,house_number:_,wm_poi_id:O,poi_id_str:G,payment_type:2,user_id:U,privacy_selected:h,ahead_discount_time:C,diners_count:f,recipient_name:v,addr_id:S,recipient_phone:g,recipient_gender:m,preview_order_callback_info:P,expected_arrival_info:{delivery_time:""},foodlist:B,business_type:b,digest:"",shipping_coupon_view_id:w,caution:y,addr_latitude:k,expected_arrival_time:A,poicoupon_view_id:K&&"0"!==K&&"-1"!==K?K:null,selected_coupons:z?void 0:this.getSelectedProductCoupon(this.tempSelectProductCoupon),sg_item_coupon_view_id:z?ne:void 0,submit_once_again:M,coupon_view_id:D,callback_info:L,recipient_address:x,token:E,hash_id:I};return this.appendGroupInfoArgs(pe),{upDateInputString:JSON.stringify(ue),validPoiCouponInputString:JSON.stringify(pe)}},onSelectCashCoupon:function(e){var o=e.detail;if(this.data.openProductCouponMutil)this.updateCashCoupon(o);else{if(this.data.drugPoiCouponMatrixA)return void this.updateCashCoupon(o);this.setCurrCoupon(o)}},setCurrCoupon:function(e){var o=e.coupon,t=o.poicoupon_view_id,i=o.type,n=e.type,p=e.operate,r=t,u=this.tempSelectProductCoupon,a=0,c=0;this.tempSelectProductCoupon={},this.setData({tempPoicouponViewId:null}),3===n&&("add"===p&&(u[i]=[r],c=1),"remove"===p&&(u={}),this.tempSelectProductCoupon=u),1===n&&("add"===p&&(a=1),"remove"===p&&(r=null),this.setData({tempPoicouponViewId:r}));var d="add"===p?r:null;this.setData({currShowCouponViewId:d,"poiHasSelected.poiCoupon":a,"poiHasSelected.productCoupon":c})},handleDisCountNum:function(e){var t=s(e),i=o(t,2);return{zs:i[0],xs:i[1]}},onSelectCashCouponOver:function(e){var o=this;return p(n().mark((function t(){var i;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.currentTarget.dataset.overfrom,o.changePoiCoupon(),t.next=4,o.setTempCouponData("selectover"===i);case 4:o.refresh();case 5:case"end":return t.stop()}}),t)})))()},handleCouponCashData:function(e,o){var n=this,p=null;this.selectProductCouponListLen=0;var r=this.data.tempPoicouponViewId,u=!1;return e.forEach((function(e){var t=e.poi_coupon_info_list,a=e.poi_coupon_valid,c=e.is_open_sg_mutil_goods_gray_switch,d=e.open_sg_mutil_goods_gray_switch;n.processPoiCoupon(t,a,o);var s=null;switch("get"===o&&(u=c),"refresh"===o&&(u=d),a){case 1:s="可用店铺券";break;case 3:s="可用商品券";break;case 2:case 4:var _;if(s="不可用代金券",t.forEach((function(e){e.poicoupon_view_id===n.data.tempPoicouponViewId&&(r=null,n.toast({message:"选择商品券后，导致店铺券不满足使用门槛，已取消店铺券勾选"}))})),p)(_=p).push.apply(_,i(t)),e.poi_coupon_info_list=p;else p=t,e.poi_coupon_info_list=[]}Object.assign(e,{title:s})})),this.setData(t({openProductCouponMutil:u,tempPoicouponViewId:r,"poiHasSelected.poiCoupon":r&&"0"!==r&&"-1"!==r?1:0},this.data.drugPoiCouponMatrixA?{}:{"poiHasSelected.productCoupon":this.selectProductCouponListLen})),e},getSelectedProductCoupon:function(e){var o=[];return Object.keys(e||{}).forEach((function(t){o.push({coupon_view_id_list:e[t],type:t})})),o},setTempCouponData:function(e){var o=this;return p(n().mark((function t(){var i,p,r,u,a,c,d,s,_,l;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=o.data,p=i.poi_coupon_info.selected_coupon_view_id,r=i.shipping_coupon_info.selected_shipping_coupon_view_id,u=i.openProductCouponMutil,a=i.drugPoiCouponMatrixA,!u){t.next=13;break}if(e){t.next=9;break}return o.tempSelectProductCoupon=o.copyProductCoupon({},o.selectProductCoupon),o.setData({"poiHasSelected.poiCoupon":p&&"-1"!==p&&"0"!==p?1:0,"poiHasSelected.productCoupon":o.selectProductCouponListLen,tempShippingCoupnViewId:r,tempPoicouponViewId:p}),t.next=7,o.updateCashCoupon();case 7:t.next=11;break;case 9:o.selectProductCoupon=o.copyProductCoupon({},o.tempSelectProductCoupon),o.setData({"poi_coupon_info.selected_coupon_view_id":o.data.tempPoicouponViewId});case 11:t.next=33;break;case 13:if(e){t.next=28;break}if(o.tempSelectProductCoupon=o.copyProductCoupon({},o.selectProductCoupon),c=((o.tempSelectProductCoupon||{})[Object.keys(o.tempSelectProductCoupon)[0]]||[])[0]||"",d=p&&"-1"!==p&&"0"!==p,o.setData({"poiHasSelected.poiCoupon":d?1:0,"poiHasSelected.productCoupon":c?1:0,tempPoicouponViewId:p,currShowCouponViewId:d?p:c,drugActiveProductCouponViewId:c}),!a){t.next=26;break}return t.prev=19,t.next=22,o.updateCashCoupon();case 22:t.next=26;break;case 24:t.prev=24,t.t0=t.catch(19);case 26:t.next=33;break;case 28:s=o.data.tempPoicouponViewId,_=s&&"-1"!==s&&"0"!==s,o.selectProductCoupon=o.copyProductCoupon({},o.tempSelectProductCoupon),l=((o.tempSelectProductCoupon||{})[Object.keys(o.tempSelectProductCoupon)[0]]||[])[0],o.setData({"poiHasSelected.poiCoupon":_?1:0,"poiHasSelected.productCoupon":l?1:0,"poi_coupon_info.selected_coupon_view_id":o.data.tempPoicouponViewId,currShowCouponViewId:_?s:l,drugActiveProductCouponViewId:l});case 33:case"end":return t.stop()}}),t,null,[[19,24]])})))()},processPoiCoupon:function(e,o,t){var i=this,n=0,p={};return e.forEach((function(e){if(e.selected_coupon&&3===o){var r=e.type,u=e.poicoupon_view_id;p[r]?p[r].indexOf(u)<=-1&&p[r].push(u):p[r]=[u],n+=1,"refresh"===t&&(i.tempSelectProductCoupon=i.copyProductCoupon({},p)),"get"===t&&(i.selectProductCoupon=i.copyProductCoupon({},p),i.tempSelectProductCoupon=i.copyProductCoupon({},p))}e.discount=i.handleDisCountNum(e.discount),e.money=i.handleDisCountNum(e.money),e.deadline=_(e.deadline)})),this.selectProductCouponListLen=this.selectProductCouponListLen+n,e},changePoiCoupon:function(){var e=this,o=this.data,t=o.poiCouponModalShown,i=o.poiCouponList;t||i.forEach((function(o){o.poi_coupon_info_list.forEach(e.poi_event_buried)})),this.setData({poiCouponModalShown:!t})},poi_event_buried:function(e,o){var t=[this.data.poi_id,o,e.poi_coupon_type>1?2:1],i=t[0],n=t[1],p=t[2],r=(0,c.default)(i,this.data.poi_id_str);l({event_type:"view",val_bid:"b_uzpp55c9",val_lab:{poi_id:r,index:n,custom:{coupon_source:p}}})},onClickGrabPoiCoupon:function(){var e=this;return p(n().mark((function o(){var t,i,p,r,c,s,_,l,h,C,f,v;return n().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return e.loading(!0),o.prev=1,t=e.getSelectedAddr(),i=e.data.previewData,p={wm_poi_id:e.data.poi_id,poi_id_str:e.data.poi_id_str,wm_order_pay_type:e.data.payType,original_price:i.original_price,total:i.total,can_use_coupon_price:i.can_use_coupon_price,order_token:i.token,activity_info_for_coupon:i.callback_info?i.callback_info.activity_info_for_coupon:"",preview_order_callback_info:i.callback_info?i.callback_info.preview_order_callback_info:""},e.appendGroupInfoArgs(p),(e.getPreviewFoodList()||[]).forEach((function(e,o){p["sku_id_list[".concat(o,"]")]=e.id,p["product_list[".concat(o,"].sku_id")]=e.id,p["product_list[".concat(o,"].num")]=e.count,p["product_list[".concat(o,"].original_price")]=e.original_price})),t&&(0,a.default)(p,{phone:t.phone||"",number:t.house_number||""}),u.default.raptorSetMetric("SGWXCouponsSelectAPIRequest",1),o.next=11,(0,d.getUserPoiCoupon)(p);case 11:r=o.sent,u.default.raptorSetMetric("SGWXCouponsSelectAPIRequestSuccess",1),u.default.raptorSetMetric("SGWXCouponsSelectRenderStart",1),Array.isArray(r)?e.setData({poiCouponList:e.handleCouponCashData(r,"get")},(function(){r&&r.length>0&&u.default.raptorSetMetric("SGWXCouponsSelectRenderSuccess",1)})):(c=r.poi_coupon_groups,s=void 0===c?[]:c,_=r.bottom_tip,l=void 0===_?"":_,h=r.bizLine,C=void 0===h?"":h,e.setData({poiCouponList:e.handleCouponCashData(s,"get"),bottom_tip:l,buzLine:C},(function(){s&&s.length>0&&u.default.raptorSetMetric("SGWXCouponsSelectRenderSuccess",1)}))),e.changePoiCoupon(),o.next=23;break;case 18:o.prev=18,o.t0=o.catch(1),f=o.t0.code,v=o.t0.message,e.toast({message:v}),f?u.default.raptorSetMetric("SGWXCouponsSelectAPIRequestFailure",1):u.default.reportErrorInfo("get-cash-coupon-error",o.t0);case 23:e.loading(!1);case 24:case"end":return o.stop()}}),o,null,[[1,18]])})))()}};exports.default=function(e){return Object.assign(e,h,{data:t(t({},e.data),h.data)})};
},{isPage:false,isComponent:false,currentFile:'package/preview/coupon-cash.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/preview/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/get-poi-id.js")),_=require("../../utils/object-assign.js"),t=1,a=function(i){return i===t},l={lxShippingCouponView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_sg_9knol9tv_mv",val_lab:{poi_id:(0,i.default)(t,a)}})},lxShippingCouponClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_sg_9knol9tv_mv",val_lab:{poi_id:(0,i.default)(t,a)}})},lxFlowerMessageClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_76qny5v8_mc",val_lab:{poi_id:(0,i.default)(t,a)}})},lxFlowerPhoneClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_ga7eljay_mc",val_lab:{poi_id:(0,i.default)(t,a)}})},lxFlowerPhoneView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_ga7eljay_mv",val_lab:{poi_id:(0,i.default)(t,a)}})},lxFlowerMessageView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_76qny5v8_mv",val_lab:{poi_id:(0,i.default)(t,a)}})},lx_address_type:0,lxAllView:function(i){var _=i.previewData,t=void 0===_?{}:_;this.lxAddrView(t).lxSubmitView()},lxAddrView:function(i){var _=i.address_type,t=void 0===_?0:_;return this.lxMge.view({val_bid:"b_zXVeV",custom:{address_type:this.lx_address_type||t,is_recommend:a(t)?1:0}}),this},lxAddrClick:function(i){var _=i.currentTarget.dataset.addressType,t=void 0===_?0:_;this.lxMge.click({val_bid:"b_Cuvkr",custom:{is_recommend:a(t)?1:0}})},lxArrivalTimeClick:function(){this.lxMge.click({val_bid:"b_8Xs6V"})},lxFoodToggleOpenClick:function(){this.lxMge.click({val_bid:"b_lxmcrvvx"})},lxFoodToggleCloseClick:function(){this.lxMge.click({val_bid:"b_or3smks8"})},lxRedpackClick:function(){this.lxMge.click({val_bid:"b_1CdKD"})},lxExpressView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.view({val_bid:"b_waimai_sg_2ddpf342_mv",poi_id:(0,i.default)(t,a)})},lxExpressClick:function(_){var t=this.data,a=t.poi_id,l=t.poi_id_str;this.lxMge.click({val_bid:"b_waimai_sg_7yzekp8d_mc",poi_id:(0,i.default)(a,l),button_code:_})},lxShopCouponClick:function(){this.lxMge.click({val_bid:"b_f6INz"})},lxPayTypeClick:function(i){this.lxMge.click({val_bid:"b_ksH4S",custom:{pay_type:i}})},lxRemindClick:function(){this.lxMge.click({val_bid:"b_e64riq44"})},lxDinnerClick:function(i){this.lxMge.click({val_bid:"b_uWU2j",custom:{dinner_usercount:i}})},lxSubmitView:function(){this.lxMge.view({val_bid:"b_JPPE5"})},lxNoAddrView:function(){this.lxMge.view({val_bid:"b_zc57bupl"})},lxSubmitClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_ciJxy",poi_id:(0,i.default)(t,a),custom:{}})},lxPrivacySwitchStatusView:function(i){var _=i.previewData.token;this.lxMge.view({val_bid:"b_lfipvofu",token:_})},lxPrivacySwitchStatusClick:function(){var i=this.data,_=i.previewData.token,t=i.privacy.using;this.lxMge.click({val_bid:"b_4hkay8i6",token:_,custom:{status:t}})},lxSupportPayByFriendView:function(){var _=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"b_waimai_zrbyp7dc_mv",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"view",a=this.data,l=a.poi_id,d=a.poi_id_str;this.lxMge[t]({val_bid:_,poi_id:(0,i.default)(l,d)})},lxSupportPayByFriendClick:function(){this.lxSupportPayByFriendView("b_waimai_zrbyp7dc_mc","click")},lxUrgencyView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.view({val_bid:"b_waimai_qqfz5787_mv",poi_id:(0,i.default)(t,a)})},lxMedicareDecisionView:function(_){var t=this.data,a=t.poi_id,l=t.poi_id_str;this.lxMge.view({val_bid:"b_waimai_gzh65m3w_mv",poi_id:(0,i.default)(a,l),module_status:_})},lxMedicareAuthView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.view({val_bid:"b_waimai_zkkuq7ox_mv",poi_id:(0,i.default)(t,a)})},lxMedicarePayClick:function(_){var t=this.data,a=t.poi_id,l=t.poi_id_str;this.lxMge.click({val_bid:"b_waimai_vgfqanar_mc",poi_id:(0,i.default)(a,l),pay_type:_})},lxNormalPayClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_hc0rurjd_mc",poi_id:(0,i.default)(t,a)})},lxMedicareAuthClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_i4tkkt4k_mc",poi_id:(0,i.default)(t,a)})},lxGiftlessView:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.view({val_bid:"b_waimai_dv6n3ejr_mv",poi_id:(0,i.default)(t,a)})},lxGiftlessConfirmClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_7864uxz0_mc",poi_id:(0,i.default)(t,a)})},lxGiftlessBackClick:function(){var _=this.data,t=_.poi_id,a=_.poi_id_str;this.lxMge.click({val_bid:"b_waimai_mfgs70nu_mc",poi_id:(0,i.default)(t,a)})},lxAddrChooseStyleView:function(i,_,t){var a,l=0;if("onLoad"===t)a=1,l=_?0:2;else{if(i||!_)return;a=2}this.lxMge.view({val_bid:"b_waimai_k4aflbqj_mv",custom:{address_status:l,default_type:a,diversion_id:2}})},lxProductCountClick:function(_,t){var a=this.data,l=a.poi_id,d=a.poi_id_str;this.lxMge.click({val_bid:"add"===_?"b_waimai_n89uz8fm_mc":"b_waimai_cg1wmm06_mc",is_collection_store:t.supply_poi_id_str?1:0,market_place_id:t.market_place_id||"-999",poi_id:(0,i.default)(l,d),sku_id:t.id||"-999",spu_id:t.spu_id||"-999",supplier_poi_id:t.supply_poi_id_str||"-999",supplier_sku_id:t.supply_spu_id||"-999",supplier_spu_id:t.supply_id||"-999"})},lxOrderDeliveryTipView:function(){this.lxMge.view({val_bid:"b_waimai_5z6yfs0z_mv",diversion_id:2})}};module.exports=function(i){return _(i,l),i};
},{isPage:false,isComponent:false,currentFile:'package/preview/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/preview/picker/arrival-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../../utils/business/errorInfoReport.js")),s=require("../../../../api/index.js").orderDeliverTime,l=require("../../../../utils/object-assign.js"),n={hideArrivalTime:function(){this.setData({"arrivalTime.show":!1})},onClickArrivalTime:function(){var e=this;return i(r().mark((function i(){var l,n,o,d,u,c,m,p,v,_,f,x,b,T,h,g,k,y,w,D,S,I,q,A,j,R,G,C,M,P,W,X;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,e.loading(!0),l=e.data,n=l.poi_id,o=l.poi_id_str,d=l.previewData,u=d.callback_info.preview_order_callback_info,c=d.wm_order_tag_type,m=d.token,p=e.business_type,v=e.orderSubmitArgs(),_=v.data,f=_.addr_longitude,x=_.addr_latitude,b=e.data.previewData.foodlist,T=b.map((function(e){return t(t({},e),{},{spu_attrs:e.attrs||[],attrs:(e.attrs||[]).map((function(e){return e.id}))})})),r.next=8,s({poi_id_str:o,wmPoiId:n,wm_poi_id:n,business_type:p,addr_longitude:f,addr_latitude:x,order_token:m,preview_order_callback_info:u,wm_order_tag_type:c,foodlist:T});case 8:h=r.sent,g=h.expected_arrival_timelist,a.default.raptorSetMetric("SGWXGetDeliveryTimeAPIRequestSuccess",1),k=e.data.previewData.expected_arrival_info.unixtime,y=[],w=0,D=g[0]&&g[0].timelist||[],S=[],I=0,q=g.length;case 17:if(!(I<q)){r.next=38;break}if(A=g[I],j=A.status,R=A.date,G=A.info,C=A.timelist,y.push(R),0!==j){r.next=34;break}S.push(C),M=C.length-1;case 23:if(!(M>-1)){r.next=32;break}if(C[M].unixtime!==k){r.next=29;break}return w=I,D=C,r.abrupt("break",32);case 29:--M,r.next=23;break;case 32:r.next=35;break;case 34:S.push(G);case 35:++I,r.next=17;break;case 38:e.expected_arrival_timelist=S,e.setData({"arrivalTime.show":!0,"arrivalTime.days":y,"arrivalTime.dayIndex":w,"arrivalTime.selectedDayIndex":w,"arrivalTime.unixtime":k,"arrivalTime.arrival_timelist":D}),a.default.raptorSetMetric("SGWXDeliveryTimeSheetRenderSuccess",1),r.next=48;break;case 43:r.prev=43,r.t0=r.catch(0),P=r.t0||{},W=P.code,X=P.message,e.alert({message:X}),W?a.default.raptorSetMetric("get-arriving-time-api-error",1,{message:X,code:W}):a.default.reportErrorInfo("get-arriving-time-error",r.t0);case 48:e.loading(!1);case 49:case"end":return r.stop()}}),i,null,[[0,43]])})))()},onClickArrivalTimeDay:function(e){var r=e.currentTarget.dataset.index,t=this.expected_arrival_timelist[r],i={"arrivalTime.dayIndex":r,"arrivalTime.scrollTop":0};l(i,"string"==typeof t?{"arrivalTime.arrival_timelist":null,"arrivalTime.info":t}:{"arrivalTime.arrival_timelist":t,"arrivalTime.info":null}),this.setData(i)},onClickArrivalTimeItem:function(e){var r=e.currentTarget.dataset,t=r.unixtime;r.status||(this.setData({"arrivalTime.show":!1,formValidState:""}),this.refresh({expected_arrival_time:t}))}};module.exports=function(e){return e.data.arrivalTime={scrollTop:0,show:!1,info:null,dayIndex:0,selectedDayIndex:0,unixtime:0,days:[],arrival_timelist:[]},e.expected_arrival_timelist=[],l(e,n)};
},{isPage:false,isComponent:false,currentFile:'package/preview/picker/arrival-time/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/privacy_protection/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../api/index.js"),i=n.privacyInfo,r=n.privacyBinding,s=require("../../api/wx.js").makePhoneCall,c={RUNNER:0,SHOPPER:1};module.exports=function(n){return a(a({},n),{},{data:a(a({},n.data),{},{privacy:{usingPrivacy:!1,scene:"",modalStatus:0,dailingPhone:"",targetPhone:"",exception:{mainMsg:"服务不稳定，号码保护暂时不可用",subMsg:"您可以使用真实号码继续拨号"},isInputError:!1,inputPhoneStr:"",inputFocus:!1,isExpired:0,wx_type:"main"}}),checkTelephone:function(t){return(t=t.replace(/\s/g,""))&&/^1[3-9][0-9]{9}$/.test(t)},fmtMsg:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"-";return(t.replace(/\s/g,"")||"").replace(/(\d{3})(\d{4})(\d{4})/g,(function(t,a,n,i){return[a,n,i].join(e)}))},updatePrivacyStatus:function(t){var e=this.data.privacy;this.setData({privacy:a(a({},e),t)})},switchMap:function(t){var e=this.data.showMap,a=this.mapSwtich,n=this.pageScrollY,i=this.mapHeight,r="HIDE"===t?0:a,s="SHOW"!==t;if(void 0!==e){if("SHOW"===t)return void this.setData({showMap:r,disableReload:s});-1!==i?n<=i&&this.setData({showMap:r,disableReload:s}):this.setData({showMap:r,disableReload:s})}},onConnect:function(t){var e=t.currentTarget.dataset.phone;e&&this.contact(e)},contact:function(t){var e=this.updatePrivacyStatus,a=this.switchMap;e({modalStatus:0,inputFocus:!1}),a("SHOW"),s({phoneNumber:t,success:function(){},fail:function(){},complete:function(){}})},handleResp:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=t.code,n=t||{},i=n.phone,r=n.action,s=n.main_desc,c=n.sub_desc,o=n.main_tip,u=n.buttons,p=n.log_field.is_expired,h=this.fmtMsg,d=this.updatePrivacyStatus,l=this.contact;void 0===a?3!==r?(1===r&&(e?l(i):d({dailingPhone:h(i),modalStatus:1,main_tip:o})),2===r&&d({modalStatus:3,targetPhone:i,exception:{mainMsg:s,subMsg:c},isExpired:p,buttons:u}),d({inputPhoneStr:""})):this.toast({message:"操作过于频繁，请稍后再试"}):d({modalStatus:3,targetPhone:i,isExpired:p})},fetchPrivacy:function(){var n=arguments,r=this;return e(t().mark((function e(){var s,o,u,p,h,d,l,g,v,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=n.length>0&&void 0!==n[0]?n[0]:"SHOPPER",o=r.updatePrivacyStatus,u=r.genPrivacyReqParam,p=r.handleResp,h=r.switchMap,d=r.data.privacy.dailingPhone,l=u(s),g=d||l.user_phone,v=a(a({},l),{},{user_phone:g.replace(/-/g,""),scene_code:c[s]}),h("HIDE"),o({scene:s}),t.prev=8,t.t0=p,t.next=12,i(v);case 12:t.t1=t.sent,(0,t.t0)(t.t1),t.next=20;break;case 16:t.prev=16,t.t2=t.catch(8),f=JSON.parse(l.third_party_phone)[0],p({code:2,phone:f,log_field:{is_expired:0}});case 20:case"end":return t.stop()}}),e,null,[[8,16]])})))()},bindingPrivacy:function(n){var i=this;return e(t().mark((function e(){var s,o,u,p,h,d,l,g,v,f,P,S,m,y;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=n.currentTarget.dataset.entrance,o=i.fmtMsg,u=i.updatePrivacyStatus,p=i.checkTelephone,h=i.handleResp,d=i.genPrivacyReqParam,l=i.data.privacy,g=l.inputPhoneStr,v=l.dailingPhone,f=l.scene,P=v.replace(/-/g,""),1!=+s){t.next=10;break}if(p(g)){t.next=8;break}return u({isInputError:!0}),t.abrupt("return");case 8:u({dailingPhone:o(g),inputFocus:!1}),P=g.replace(/\s/g,"");case 10:return S=d(f),m=a(a({},S),{},{scene_code:c[f],user_phone:P}),t.prev=12,t.t0=h,t.next=16,r(m);case 16:t.t1=t.sent,(0,t.t0)(t.t1,!0),t.next=24;break;case 20:t.prev=20,t.t2=t.catch(12),y=JSON.parse(S.third_party_phone)[0],h({code:2,phone:y,log_field:{is_expired:0}});case 24:case"end":return t.stop()}}),e,null,[[12,20]])})))()},onTapChangeDailingPhone:function(){(0,this.updatePrivacyStatus)({modalStatus:2,inputFocus:!0})},onTapCancelChangeDailingPhone:function(){var t=this.updatePrivacyStatus;setTimeout((function(){t({modalStatus:1,inputPhoneStr:"",isInputError:!1,inputFocus:!1})}),200)},onTapCallWithoutPrivacy:function(){var t=this.data.privacy.targetPhone;this.contact(t)},onTapCancelCall:function(){var t=this.updatePrivacyStatus,e=this.switchMap;t({modalStatus:0}),e("SHOW")},onInputChange:function(t){var e=this.updatePrivacyStatus,a=this.checkTelephone,n=this.data.privacy.isInputError,i=t.detail.value;(i=i.replace(/\s/g,"").substring(0,11)).length>3&&(i="".concat(i.substring(0,3)," ").concat(i.substring(3,i.length))),i.length>8&&(i="".concat(i.substring(0,8)," ").concat(i.substring(8,i.length))),e({inputPhoneStr:i,isInputError:13===i.length?!a(i):!!i&&n})},onTapClearInputText:function(){(0,this.updatePrivacyStatus)({inputPhoneStr:"",isInputError:!1})},prohibitScroll:function(){}})};
},{isPage:false,isComponent:false,currentFile:'package/privacy_protection/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shop-inner-search/guide-content/guide-content-log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/createClass"),l=require("../../../api/analytics.js").event,t=require("../../../utils/get-poi-id.js");exports.default=function(){function o(i,l){e(this,o),this.poi_id_lx=t(i,l)}return i(o,[{key:"updatePoiId",value:function(e,i){this.poi_id_lx=t(e,i)}},{key:"hotKeywordShow",value:function(e,i){l({event_type:"view",val_bid:"b_wGsBC",val_lab:{poi_id:this.poi_id_lx,custom:{label_word:e,index:i}}})}},{key:"hotKeywordClick",value:function(e,i){l({event_type:"click",val_bid:"b_OISiA",val_lab:{poi_id:this.poi_id_lx,custom:{label_word:e,index:i}}})}},{key:"historyKeywordShow",value:function(e,i){l({event_type:"view",val_bid:"b_khpymkub",val_lab:{poi_id:this.poi_id_lx,custom:{key_word:e,index:i}}})}},{key:"historyKeywordClick",value:function(e,i){l({event_type:"click",val_bid:"b_sp4bpwi8",val_lab:{poi_id:this.poi_id_lx,custom:{key_word:e,index:i}}})}},{key:"historyClearClick",value:function(){l({event_type:"click",val_bid:"b_CiOdK",val_lab:{poi_id:this.poi_id_lx}})}}]),o}();
},{isPage:false,isComponent:false,currentFile:'package/shop-inner-search/guide-content/guide-content-log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shop-inner-search/history-keywords-manager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),n=require("../../adapter/index.js");exports.default=function(){function u(e,t){r(this,u),this.prefix=e,this.uniqueKey=t}var a;return i(u,[{key:"_initHistoryKeyword",value:(a=t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.uniqueKey&&this.prefix){e.next=2;break}return e.abrupt("return",[]);case 2:return e.prev=2,e.next=5,n.Storage.getStorage("".concat(this.prefix,"_").concat(this.uniqueKey));case 5:return r=e.sent,e.abrupt("return",JSON.parse(r));case 9:return e.prev=9,e.t0=e.catch(2),e.abrupt("return",[]);case 12:case"end":return e.stop()}}),t,this,[[2,9]])}))),function(){return a.apply(this,arguments)})},{key:"_recordHistoryKeyword",value:function(e,t){if(!(this.uniqueKey&&this.prefix&&e&&t))return e;if(0===e.length)return e.push({text:t}),n.Storage.setStorage("".concat(this.prefix,"_").concat(this.uniqueKey),JSON.stringify(e)),e;var r=[];return r.push({text:t}),e.forEach((function(e){e&&e.text&&t!==e.text&&r.push(e)})),r.length>10&&r.splice(r.length-1),n.Storage.setStorage("".concat(this.prefix,"_").concat(this.uniqueKey),JSON.stringify(r)),r}},{key:"_clearHistoryKeyword",value:function(){this.uniqueKey&&this.prefix&&n.Storage.removeStorage("".concat(this.prefix,"_").concat(this.uniqueKey))}}]),u}();
},{isPage:false,isComponent:false,currentFile:'package/shop-inner-search/history-keywords-manager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shop-inner-search/shop-inner-search-log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/objectSpread2"),s=require("../../utils/get-poi-id.js"),o=require("../../api/analytics.js"),_=o.manual_pv,e=o.event,d={__pv:function(i,o){_({c_id:"c_3slqkml9",val_lab:{custom:{poi_id:s(i,o)}}})},__searchResultShow:function(i,o,_,d,t,l,r){e({event_type:"view",val_bid:"b_bx5fhk5t",val_lab:{keyword:o,poi_id:s(i,r),stid:l,custom:{has_result:_,poisearch_log_id:d,poisearch_global_id:t}}})},__logSearchResultView:function(o){var _=o.keyword,d=o.poi_id,t=o.index,l=o.spu_id,r=o.poisearch_log_id,p=o.poisearch_global_id,a=o.stid,c=o.poi_id_str,u=o.supply_poi_sku,h=void 0===u?{}:u;e({event_type:"view",val_bid:"b_yVBK3",val_lab:{keyword:_,poi_id:s(d,c),index:t,position_index:1,stid:a,custom:i({},{spu_id:l,poisearch_log_id:r,poisearch_global_id:p}),is_collection_store:Number(this.data.isGatherPoi),supplier_poi_id:h.supply_poi_id_str||"",supplier_sku_id:h.supply_sku_id||"",supplier_spu_id:h.supply_spu_id||""}})},__logClickProductInfo:function(o){var _=o.index,d=o.item;try{var t={spu_id:d.id,sku_id:d.skus&&d.skus[0].id,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId},l=d.skus&&d.skus[0]&&d.skus[0].supply_poi_sku?d.skus[0].supply_poi_sku:{};e({event_type:"click",val_bid:"b_BjWYc",val_lab:{keyword:this.keywordRecord,poi_id:s(this.poiID,this.poi_id_str),index:_,position_index:1,stid:this.stid,custom:i(i({},t),{},{unify_price:d.unify_price||void 0,card_price_type:d.unify_price?10:void 0}),is_collection_store:Number(this.data.isGatherPoi),supplier_poi_id:l.supply_poi_id_str||"",supplier_sku_id:l.supply_sku_id||"",supplier_spu_id:l.supply_spu_id||""}})}catch(i){console.error(i)}},__logViewProductInfo:function(i){var s=i.index,o=i.item;try{var _={spu_id:o.id,sku_id:o.skus&&o.skus[0].id,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId,unify_price:o.unify_price||void 0,card_price_type:o.unify_price?10:void 0};this.lxViewProductInfo(this.keywordRecord,this.poiID,s,_,this.poi_id_str)}catch(i){console.error(i)}},__logClickMultiSpuBtn:function(i){var s=i.id,o=i.item,_=i.index,e=i.stype;try{if("spu-item"===e){var d={spu_id:s,sku_id:o.skus&&o.skus[0].id,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};this.lxClickSpuMulti(this.keywordRecord,this.poiID,_,d,this.poi_id_str)}}catch(i){console.error(i)}},__logViewFoodModal:function(i){var s=i.spu,o=i.original_index;try{var _={spu_id:s.id,sku_id:s.skus&&s.skus[0].id,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};this.lxViewModalFood(this.keywordRecord,this.poiID,o,_,this.stid,this.poi_id_str)}catch(i){console.error(i)}},__logClickAddFood:function(i,s,o,_){try{var e=this.data.productList,d={sku_id:i,spu_id:s,has_result:e&&e.length>0?1:0,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};this.lxClickAddFood(this.keywordRecord,this.poiID,o,d,_,this.poi_id_str)}catch(i){console.error(i)}},__logClickAddLimit:function(i,s,o,_){try{var e=this.data.productList,d={sku_id:i,spu_id:s,has_result:e&&e.length>0?1:0,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};this.lxClickAddLimit(this.keywordRecord,this.poiID,o,d,_,this.poi_id_str)}catch(i){console.error(i)}},__logClickDelFood:function(i,s,o,_){try{var e=this.data.productList,d={sku_id:i,spu_id:s,has_result:e&&e.length>0?1:0,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};this.lxClickDelFood(this.keywordRecord,this.poiID,o,d,_,this.poi_id_str)}catch(i){console.error(i)}},__logClickImmediateBuy:function(o){try{var _=o.skus&&o.skus[0]&&o.skus[0].supply_poi_sku?o.skus[0].supply_poi_sku:{},d={spu_id:o.id,sku_id:o.skus&&o.skus[0].id,poisearch_log_id:this.poisearch_log_id,poisearch_global_id:this.globalId};e({event_type:"click",val_bid:"b_waimai_ruz32yhf_mc",val_lab:i(i({},d),{},{poi_id:s(this.poiID,this.poi_id_str),button_name:"立即购买",unify_price:o.unify_price||void 0,is_collection_store:Number(this.data.isGatherPoi),supplier_poi_id:_.supply_poi_id_str||"",supplier_sku_id:_.supply_sku_id||"",supplier_spu_id:_.supply_spu_id||""})})}catch(i){}}},t={lxClickSpuMulti:function(o,_,d,t,l){e({event_type:"click",val_bid:"b_6bbo66aq",val_lab:{keyword:o,poi_id:s(_,l),index:d,position_index:1,custom:i({},t)}})},lxViewModalFood:function(o,_,d,t,l,r){e({event_type:"view",val_bid:"b_f7ur7zus",val_lab:{keyword:o,poi_id:s(_,r),index:d,stid:l,custom:i({},t)}})},lxClickAddFood:function(o,_,d,t,l,r){var p="",a="";switch(l){case"spu-item":p="b_lR1gR",a=this.stid;break;case"product-info":p="b_vf2gtts2";break;case"modal-food":p="b_bGeUX",a=this.stid;break;default:p=""}p&&e({event_type:"click",val_bid:p,val_lab:{keyword:o,poi_id:s(_,r),index:d,position_index:1,stid:a,custom:i({},t)}})},lxClickAddLimit:function(o,_,d,t,l,r){var p="";switch(l){case"spu-item":p="b_860ejely";break;case"product-info":p="b_92n19ae5";break;case"modal-food":p="b_1km3ums6";break;case"cart-list":p="b_6seapccm";break;case"cart-more":p="b_1ucxn0wj";break;default:p=""}e({event_type:"view",val_bid:p,val_lab:{keyword:o,poi_id:s(_,r),index:d,custom:i({},t)}})},lxClickDelFood:function(o,_,d,t,l,r){var p="",a="";switch(l){case"spu-item":p="b_2hlyugre",a=this.stid;break;case"product-info":p="b_klrw8a90";break;case"modal-food":p="b_nrb8gump",a=this.stid;break;default:p=""}p&&e({event_type:"click",val_bid:p,val_lab:{keyword:o,poi_id:s(_,r),index:d,stid:a,custom:i({},t)}})},lxViewProductInfo:function(o,_,d,t,l){e({event_type:"view",val_bid:"b_mf8mqqfw",val_lab:{keyword:o,poi_id:s(_,l),index:d,custom:i({},t)}})}};module.exports=function(i){return Object.assign(i,d,t),i};
},{isPage:false,isComponent:false,currentFile:'package/shop-inner-search/shop-inner-search-log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shop-inner-search/utils/unify-price-helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e={SingleColumnSearchProductCard:11,DoubleColumnSearchProductCard:12},i={11:["1_1_0","3_1_0","4_1_0","5_1_0","6_1_0","7_1_0","14_1_0","15_1_0","16_1_0","17_1_0","19_1_0","20_1_0","21_1_0","22_1_0","23_1_0","24_1_0"],12:["1_1_0","4_1_0","5_1_0","6_1_0","7_1_0","19_1_0"]};module.exports={initUnifyPriceHelper:function(_,r){var c={priceScene:r,priceSceneCombo:"",isShowUnifyPrice:!1,isPriceShowTwoLine:!1},n=_.unify_price;if(c.isShowUnifyPrice=!!n&&!!n.activity_info,!c.isShowUnifyPrice)return c;var o=n.activity_info;c.priceSceneCombo="".concat(o.activity_price_source||0,"_1_").concat(o.secondary_activity_price_source||0);var t=i[r].includes(c.priceSceneCombo);return c.isPriceShowTwoLine=t&&r===e.DoubleColumnSearchProductCard?n.activity_info.quota_per_order>0:!t,c},getLxUnifyPriceParams:function(e,i){return{unify_price:e&&e.unify_price||void 0,card_price_type:i||"-999"}},PriceScene:e,UnifyPriceCardType:{CellGrid:12,CellNormal:10}};
},{isPage:false,isComponent:false,currentFile:'package/shop-inner-search/utils/unify-price-helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shopping-guide/data-process.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={header_pic:function(t){var e=t.data.json_data,i=t.props_data;return e.titleBar=i.title,e},guide_girdle:function(t){return t.data.json_data},guide_coupon:function(t){return t.data.json_data},guide_productinfo:function(t,e){var i=t.data.json_data;return i.status=i.product_status,i.id=e.pathQuery.spu_id,i},guide_delivery:function(t){var e=t.data.json_data;if(e&&e.delivery_info&&e.delivery_info.delivery_content){var i=e.delivery_info.delivery_content;e.delivery_info.color_texts.forEach((function(t){i=i.replace(t,"<highlight>".concat(t,"<highlight>"))})),e.delivery_info.delivery_content=i.split("<highlight>")}return e},guide_brand:function(t){return t.data.json_data},guide_detail_info:function(t){return t.data.json_data},guide_price_desc:function(t){var e=t.props_data;return e.descList&&e.descList.length&&(e.descList=JSON.parse(e.descList)),e},guide_add:function(){}};
},{isPage:false,isComponent:false,currentFile:'package/shopping-guide/data-process.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/shopping-guide/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/objectSpread2"),_=require("../../api/analytics.js"),a=_.event,t=_.manual_pv,e={_lxPv:function(){var i=this.pathQuery,_=i.poi_id,a=i.spu_id;t({c_id:"c_waimai_bs3e6x7x",val_lab:{poi_id:_,spu_id:a,custom:{poi_id:_,spu_id:a}}})},_lxGridleView:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id,e=this.data,o=e.GIRDLE,p=e.guideModule[o].promotion_info,d=p.recommend_count,u=p.recommend_count_price,l=p.promotion_price_list;a({event_type:"view",val_bid:"b_waimai_1z5qq9jz_mv",val_lab:{poi_id:_,spu_id:t,custom:{multiple_average_price:[d,u],multiple_different_price:l}}})},_lxGridleClick:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id,e=this.data,o=e.GIRDLE,p=e.guideModule[o].promotion_info,d=p.recommend_count,u=p.recommend_count_price;a({event_type:"click",val_bid:"b_waimai_1z5qq9jz_mc",val_lab:{poi_id:_,spu_id:t,custom:{multiple_average_price:[d,u]}}})},_lxCouponTagView:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id,e=this.data,o=e.COUPON,p=e.guideModule[o].product_tags,d=[];p.forEach((function(i){var _=i.rule_id;d.push(_)}));var u={event_type:"view",val_bid:"b_waimai_w9i2kltz_mv",val_lab:{poi_id:_,spu_id:t,custom:{coupon_id:[].concat(d).join(",")}}};a(u)},_lxCouponTagClick:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id;a({event_type:"click",val_bid:"b_waimai_w9i2kltz_mc",val_lab:{poi_id:_,spu_id:t}})},_lxPoiEntryView:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id;a({event_type:"view",val_bid:"b_waimai_6otssuy8_mv",val_lab:{poi_id:_,spu_id:t}})},_lxPoiEntryClick:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id;a({event_type:"click",val_bid:"b_waimai_6otssuy8_mc",val_lab:{poi_id:_,spu_id:t}})},__logClickDelFood:function(i,_){var t=this.pathQuery.poi_id,e=this.data,o=e.cartCountMap,p=void 0===o?{}:o,d=e.skuMap,u=void 0===d?{}:d,l={event_type:"click",val_lab:{poi_id:t,spu_id:_,sku_id:i,custom:{item_num:p[_]||0,stock:u[i].real_stock}},val_bid:"b_drcirj5y"};a(l)},__logViewFoodModal:function(i){var _=i.spu.isRecomend,t=this.pathQuery,e=t.poi_id,o=t.spu_id;a({event_type:"view",val_lab:{poi_id:e,spu_id:o,custom:{show_position:_?1:0}},val_bid:"b_waimai_92jx5p7c_mv"})},__logViewBrand:function(){var i=this.pathQuery.poi_id;a({event_type:"view",val_lab:{poi_id:i},val_bid:"b_waimai_reepzq2a_mv"})},_lxRecomendProductView:function(){var i=this.pathQuery.spu_id,_=this.pathQuery.poi_id,t=this.trace_id;a({event_type:"view",val_lab:{poi_id:_,spu_id:i,custom:{rank_trace_id:t}},val_bid:"b_waimai_fqzd9lbn_mv"})},__logClickAddFood:function(i,_,t){var e=this.pathQuery.poi_id,o=this.trace_id;a({event_type:"view",val_lab:{poi_id:e,spu_id:_,index:t+1,custom:{rank_trace_id:o}},val_bid:"b_waimai_fqzd9lbn_mc"})},__lxRecomendProductClick:function(i,_){var t=this.pathQuery.poi_id,e=this.trace_id;a({event_type:"click",val_lab:{poi_id:t,spu_id:_,index:i+1,custom:{rank_trace_id:e}},val_bid:"b_waimai_yiln2k3g_mc"})},__lxCouponModalView:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id;a({event_type:"view",val_lab:{poi_id:_,spu_id:t},val_bid:"b_waimai_jq01ewmb_mv"})},__lxClickMoreActivity:function(){var i=this.pathQuery,_=i.poi_id,t=i.spu_id;a({event_type:"click",val_lab:{poi_id:_,spu_id:t},val_bid:"b_waimai_3hanc03s_mc"})},__lxGetCoupon:function(i){var _=this.pathQuery,t=_.poi_id,e=_.spu_id;a({event_type:"click",val_lab:{poi_id:t,spu_id:e,coupon_id:i},val_bid:"b_waimai_uwcq8swd_mc"})},_lxSubmitButtonNoCouponView:function(_){var t=this.pathQuery,e=t.poi_id,o=t.spu_id,p={event_type:"view",val_lab:i({poi_id:e,spu_id:o},_),val_bid:"b_cxekr1za"};a(p)},_lxSubmitButtonHasCoupnView:function(i){var _=this.pathQuery,t=_.poi_id,e=_.spu_id;a({event_type:"view",val_lab:{poi_id:t,spu_id:e,coupon_id:i},val_bid:"b_waimai_8l901w58_mv"})},_lxSubmitButtonHasCouponClick:function(i){var _=this.pathQuery,t=_.poi_id,e=_.spu_id;a({event_type:"click",val_lab:{poi_id:t,spu_id:e,coupon_id:i},val_bid:"b_waimai_8l901w58_mc"})},_lxSubmitButtonNoCouponClick:function(_){var t=this.pathQuery,e=t.poi_id,o=t.spu_id,p={event_type:"click",val_lab:i({poi_id:e,spu_id:o},_),val_bid:"b_quycl1gq"};a(p)}};module.exports=function(i){return Object.assign(i,e),i};
},{isPage:false,isComponent:false,currentFile:'package/shopping-guide/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/buy-again.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../utils/business/errorInfoReport.js")),i=require("../../adapter/index.js"),o=e(require("../../utils/get-poi-id.js")),s=require("../../actions/purchase.js").setRecipient,n=require("../../api/index.js").getFoodlist,u=require("../../api/analytics.js").event,c=i.wxAPI.navigateTo,d=function(e,r,t,o,n,u,d,l,g,p){var f=(0,i.getStore)(),h=i.globalData.drugRecommendFoodlist;if(h&&!o){var m=h.foodlist,v=void 0===m?[]:m,b=h.scheme,_=void 0===b?"":b;return i.globalData.restaurantBuyAgain={message:d||"",foodlist:v},void(_&&c({url:"".concat(_,"&buzType=9")}))}var x=o.caution,q=o.foodlist,y=o.sg_gather_flag,j=!!Number(y),A="/pages/restaurant/restaurant?poi_id=".concat(r,"&poi_id_str=").concat(p||"","&from=").concat(g);j?(A+=q&&q.length?"&spu_id=".concat(q[0].id):"",A+="&sg_gather_flag=".concat(y)):(i.globalData.restaurantBuyAgain={message:d,foodlist:q},f.dispatch(s({caution:x})),A+="&hash_id=".concat(t)),function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};c(e).catch((function(){var r="";"orders"===e.sourcePage&&(r="orders-orderAgain-fail"),"order-info"===e.sourcePage&&(r="orderInfo-orderAgain-fail"),a.default.reportErrorInfo(r,"再来一单点击异常")}))}({url:A,sourcePage:l})},l=function(){var e=t(r().mark((function e(t){var a,i,s,c,l,g,p,f,h,m,v;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.isDrugRecommend){e.next=4;break}return d(),this.loading(!1),e.abrupt("return");case 4:return a=t.currentTarget.dataset,i=a.id,s=a.poi,c=a.poiIdStr,l=a.index,a.scheme,t.pageType,g=t.sourcePage,p=t.from,e.prev=5,this.route.includes("pages/orders/orders")&&u({event_type:"click",val_bid:"b_32onicff",val_lab:{poi_id:(0,o.default)(s,c),index:l,custom:{order_id:i}}}),e.next=9,n({id:i});case 9:f=e.sent,d(0,s,i,f,0,0,"",g,p,c),e.next=19;break;case 13:e.prev=13,e.t0=e.catch(5),h=e.t0.code,m=e.t0.data,v=e.t0.message,2===h?this.alert({message:"商家已下线，无法下单。"}):3===h?this.alert({message:"商家休息中，暂时无法下单。"}):m&&m.foodlist?d(0,s,i,m,0,0,v,g,p,c):this.alert({message:v,textOK:"知道了"});case 19:this.loading(!1);case 20:case"end":return e.stop()}}),e,this,[[5,13]])})));return function(r){return e.apply(this,arguments)}}();module.exports=function(e){e.onClickBuyAgain=l};
},{isPage:false,isComponent:false,currentFile:'package/utils/buy-again.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/error-code-confirm.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../utils/object-assign.js"),a=require("../../constants.js"),n=a.UNFREEZE_PHONE,i=a.CODE_GOTO_LOGIN_TOKEN,_=a.CODE_GOTO_LOGIN,o=a.CODE_UN_FREEZE,m=a.CODE_UN_LOCK,b=a.CODE_UN_BAN,l=require("../../api/wx.js").makePhoneCall,c=require("../../api/analytics.js").event,v={isNeedGotoLogin:!1,errorCodeConfirmUnfreezeCallback:function(){this.isNeedGotoLogin&&(this.isNeedGotoLogin=!1,(0,e.Login)())},errorCodeConfirmShow:function(t){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";t===i?(c({val_bid:"b_waimai_wctob4hm_mv",event_type:"view",val_lab:{button_name:"去登录"}}),this.confirm({message:"由于您的账号近期存在异常操作，为确保账号安全，请重新登录。",textOK:"去登录",textCannel:"取消",cannel:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"取消"}})},ok:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"去登录"}}),(0,e.Login)()}})):t===_||t===b?(c({val_bid:"b_waimai_wctob4hm_mv",event_type:"view",val_lab:{button_name:"拨打电话"}}),this.confirm({message:"您的账号异常，请拨打客服电话10107888咨询解决",textOK:"拨打电话",textCannel:"取消",ok:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"拨打电话"}}),l({phoneNumber:n,success:function(){},fail:function(){},complete:function(){}})},cannel:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"取消"}})}})):t===o?(c({val_bid:"b_waimai_wctob4hm_mv",event_type:"view",val_lab:{button_name:"去登录解锁"}}),this.confirm({message:"您的账号近期存在异常操作，为确保账号安全，已将账号锁定。",textOK:"去登录解锁",textCannel:"取消",ok:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"去登录解锁"}}),(0,e.Login)()},cannel:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"取消"}})}})):t===m?(c({val_bid:"b_waimai_wctob4hm_mv",event_type:"view",val_lab:{button_name:"我知道了"}}),this.alert({message:"您的账号近期存在异常操作，为确保账号安全，已将账号锁定，请使用电脑访问www.meituan.com进行解锁",textOK:"我知道了",ok:function(){c({val_bid:"b_waimai_kbmhf71y_mc",event_type:"click",val_lab:{button_name:"我知道了"}})}})):a&&this.toast({message:a})}};module.exports=function(e){return t(e,v),e};
},{isPage:false,isComponent:false,currentFile:'package/utils/error-code-confirm.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/infinite-list-utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={splice:function(e,t,r){if(e<0)return{};if(!t)return{};if(!r||!r.length)return{};var n={};return r.forEach((function(r,o){n["".concat(t,"[").concat(e+o,"]")]=r})),n}};
},{isPage:false,isComponent:false,currentFile:'package/utils/infinite-list-utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/isShowRise.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(r){var e=r[0].price,i=r[0].origin_price,n=r.every((function(r){return r.price===e})),t=r.every((function(r){return r.origin_price===i}));return n&&t&&e!==i?"":"起"};
},{isPage:false,isComponent:false,currentFile:'package/utils/isShowRise.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/process-highlight-tags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={processHighlightTags:function(t){if("string"!=typeof t)return{highlightedText:"",cleanText:""};var e="",h=t,i=/<highlight>(.*?)<\/highlight>/,g=t.match(i);return g&&(e=g[1],h=t.replace(i,e)),{highlightedText:e,cleanText:h}}};
},{isPage:false,isComponent:false,currentFile:'package/utils/process-highlight-tags.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/rpxTranslate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,r){var t=0,s=375;return wx.getSystemInfo({success:function(u){(s=u.screenWidth,"px"===r)?t=Number(e*s/750):"rpx"===r&&(t=Number(750*e/s))}}),t};
},{isPage:false,isComponent:false,currentFile:'package/utils/rpxTranslate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("package/utils/searchHighLight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(i,n){var t="",e="",c="",o=!1,h=0;if(void 0===n||void 0===i)return{hasHighLightSection:o};if(o=-1!==i.indexOf(n)){var r=i.indexOf(n),f=Array.from(i);return 0===r?(h=0,t=n,e="",f.splice(n.length).forEach((function(i){e+=i}))):r+n.length===i.length?(h=2,c=n,t="",f.slice(0,r).forEach((function(i){t+=i}))):(h=1,t="",f.slice(0,r).forEach((function(i){t+=i})),e=n,c="",f.slice(r+n.length).forEach((function(i){c+=i}))),{hasHighLightSection:o,firstSection:t,secondSection:e,thirdSection:c,highlightSectionIndex:h}}return{hasHighLightSection:o}};
},{isPage:false,isComponent:false,currentFile:'package/utils/searchHighLight.js'});$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-abs bg-white'])
Z([[7],[3,'isShuldAddPhonePrefix']])
Z([3,'onPrefixTap'])
Z([[2,'||'],[[7],[3,'currPhonePrefix']],[1,86]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'locSearch']],[3,'city']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./package/addr-add/addr-add.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oBB=_n('view')
_rz(z,oBB,'class',0,e,s,gg)
var lCB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,oBB,gg);
var aDB=_v()
_(oBB,aDB)
if(_oz(z,1,e,s,gg)){aDB.wxVkey=1
var eFB=_mz(z,'select-phone-prefix',['bindonPrefixTap',2,'currPrefix',1],[],e,s,gg)
_(aDB,eFB)
}
var tEB=_v()
_(oBB,tEB)
if(_oz(z,4,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
aDB.wxXCkey=3
tEB.wxXCkey=1
lCB.pop()
_(r,oBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/addr-add/addr-add.wxml'] = [$gwx1_XC_0, './package/addr-add/addr-add.wxml'];else __wxAppCode__['package/addr-add/addr-add.wxml'] = $gwx1_XC_0( './package/addr-add/addr-add.wxml' );
	;__wxRoute = "package/addr-add/addr-add";__wxRouteBegin = true;__wxAppCurrentFile__="package/addr-add/addr-add.js";define("package/addr-add/addr-add.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/business/newOwlErrorManager.js"),s=require("../../actions/addr-edit.js"),o=require("../../actions/purchase.js"),d=e(require("../../utils/business/errorInfoReport.js")),c=require("../../adapter/index.js"),u=require("../../utils/throttle.js"),h=require("../../components/loc-search/loc-search.js"),l=require("../../utils/mix.js"),p=require("../../api/index.js"),g=p.cityName,m=p.saveAddr,f=p.updateAddr,v=p.mafSearch,_=p.getAddrDetail,x=p.deleteAddr,b=require("../../weapp-redux/index.js").connect,w=require("../../utils/object-assign.js"),P=require("../../pages/base.js"),k=c.wxAPI.request,S=b(void 0,(function(e){return{dispatchUnsetAddrEdit:function(){e((0,s.unset)())},setRecipient:function(t){return e((0,o.setRecipient)(t))}}}))(P({pageName:"addr-add",data:{focusedInput:"name",name:"",gender:"先生",address:"",house_number:"",phone:"",validname:!0,validaddress:!0,validhouse_number:!0,validphone:!0,inputName:"",inputHouse_number:"",inputPhone:"",showMap:!1,addresses:[],searchTextInput:"",searchText:"",searchResults:[],phoneSuggest:[],action:"add",near:[],locCity:"",currPhonePrefix:86},actions:{add:1,del:2,edit:3},sources:{preview:1,mine:2},from:"",source:"mine",id:"",poi_id:"",poi_id_str:"",action:"add",latitude:0,longtitude:0,bind_type:0,validGender:function(e){return 1===Number(e)?"先生":"女士"},onClickGender:function(e){var t=e.currentTarget.dataset.gender;this.setData({gender:this.validGender(t)})},onInputName:function(e){var t=e.detail.value;this.setData({name:t,validname:!0})},onInputPhone:function(e){var t=e.detail.value;this.setData({phone:t,validphone:!0,phoneSuggest:this.calcPhoneSuggest(t)})},onInputHouse:function(e){var t=e.detail.value;this.setData({house_number:t,validhouse_number:!0})},calcPhoneSuggest:function(e){var t=(0,c.getStore)().getState().user.addresses,a=e.length;if(a>=11||0===a)return[];for(var n=[],i={},r=t.length,s=0;s<r;++s){var o=t[s].phone;11!==o.length||i.hasOwnProperty(o)||-1===o.indexOf(e)||(i[o]=1,n.push(o))}return n},blurTo:0,onFocusPhone:function(){clearTimeout(this.blurTo),this.setData({phoneSuggest:this.calcPhoneSuggest(this.data.phone)})},onBlurPhone:function(){var e=this;clearTimeout(this.blurTo),this.blurTo=setTimeout((function(){e.setData({phoneSuggest:[]})}),100)},onClickPhoneSuggest:function(e){var t=e.currentTarget.dataset.phone;this.data.inputPhone===t&&this.setData({inputPhone:"".concat(t," ")}),this.setData({showPhoneSuggest:!1,phoneSuggest:[],inputPhone:t,phone:t})},getArgs:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this.id,a=this.action,n=this.actions,i=this.source,r=this.sources,s=this.data,o=s.name,d=s.address,c=s.house_number,u=s.phone,h=s.gender,l=this.latitude,p=this.longitude,g=this.poi_id,m=this.poi_id_str;return{type:n[a]||n.add,id:t,name:o,phone:u,address:d,latitude:l,longitude:p,gender:h,house_number:c,source:r[i]||r.mine,bind_type:11,wm_poi_id:e?"":g||"",poi_id_str:m}},catNavigateBack:function(e){wx.navigateBack({fail:function(){r.owlErrorManager.report(e,"页面跳回异常","P1")}})},onClickSubmit:function(){var e=this;return i(a().mark((function t(){var r,s,o,d,c,u,h,l,p,g,v,_,x,b,P,k,S,y,T,D,C,q,I,N,A,M,j,R,O,B;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:for(s=(r=[{id:"name",msg:"联系人不能为空",test:function(e){return!!e}},{id:"phone",msg:"请填写正确的手机号",test:function(t){var a=e.data.currPhonePrefix,n=null,i=0;switch(Number(a)){case 86:n=/\d{11}/,i=11;break;case 852:case 853:n=/\d{8}/,i=8;break;case 886:n=/\d{9}/,i=9;break;default:n=/\d{11}/,i=11}return n.test(t)&&String(t).length===i}},{id:"address",msg:"请选择正确的地址"}]).length,o=e.data,d={},c="",u=0;u<s;++u)l=(h=r[u]).id,p=h.msg,g=h.test,v=o[l],v&&(!g||g(v))||(d["valid".concat(l)]=!1,c||(c=p));if(!c){t.next=10;break}e.toast({message:c}),t.next=30;break;case 10:return e.loading(!0),_=e.getArgs(),x=_.id,b=_.name,P=_.phone,k=_.gender,S=_.house_number,y=_.address,T=_.bind_type,D=e.address_location,C=e.location,q=e.data.currPhonePrefix,I={data:{user_confirmed:!0,address_info:n(n({address_view_id:x,recipient_name:b,phone:P,gender:"先生"===k?1:2,house_number:S,tag_id:0,address_name:y},C),{},{address_source:T,address_location:D,phone_inter_code:q})}},t.prev=14,N="edit"===e.action?f:m,t.next=18,N(I);case 18:A=t.sent,M=A.id,j=A.over_shipping,R=A.over_shipping_txt,1===j?e.confirm({message:R,textOK:"仍然保存",textCancel:"调整地址",ok:function(){var t=i(a().mark((function t(){var n,i,r,s;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,n=e.getArgs(!0),t.next=5,f(Object.assign(I,{address_view_id:M}));case 5:i=t.sent,r=i.id,"preview"===e.from&&e.setRecipient(w(n,{id:r,phone:"".concat(q,"_").concat(P)})),e.catNavigateBack(e.from),t.next=15;break;case 11:t.prev=11,t.t0=t.catch(1),s=t.t0.message,e.alert({message:s});case 15:e.loading(!1);case 16:case"end":return t.stop()}}),t,null,[[1,11]])})));return function(){return t.apply(this,arguments)}}()}):("preview"===e.from&&(O=e.getArgs(!0),e.setRecipient(w(O,{id:M,phone:"".concat(q,"_").concat(P)}))),e.catNavigateBack(e.from)),t.next=29;break;case 25:t.prev=25,t.t0=t.catch(14),B=t.t0.message,e.alert({message:B});case 29:e.loading(!1);case 30:case"end":return t.stop()}}),t,null,[[14,25]])})))()},onClickDelete:function(){var e,t=this;this.loading(!0);try{this.confirm({message:"确认要删除地址",textOK:"确认",textCancel:"取消",ok:(e=i(a().mark((function e(){var n;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.loading(!0),e.prev=1,e.next=4,x({data:{address_view_id:t.id}});case 4:t.catNavigateBack(t.from),e.next=11;break;case 7:e.prev=7,e.t0=e.catch(1),n=e.t0.message,t.alert({message:n});case 11:t.loading(!1);case 12:case"end":return e.stop()}}),e,null,[[1,7]])}))),function(){return e.apply(this,arguments)})})}catch(e){var n=e.message;this.alert({message:n})}this.loading(!1)},t:0,addrFilter:function(e){var t=e.name,a=e.address,n=e.wm_latitude,i=e.wm_longitude,r=e.location,s=e.distance,o=e.addr_info,d=this.data.searchText,c="",u=t,h=s,l=t.indexOf(d);return l>=0?(c=t.slice(0,l),u=t.slice(l+d.length)):d="",(h=parseInt(h,10))>0&&(h>=1e3?(h=(h/1e3).toFixed(1),h+="千米"):h+="米"),{prename:c,poiName:d,leftName:u,name:t,address:a,wm_latitude:n,wm_longitude:i,location:r,distance:h,addr_info:o}},onPrefixTap:function(e){var t=e.detail.code;this.setData({currPhonePrefix:t})},getCommonParams:function(){var e=(0,c.getStore)().getState(),t=e.wx,a=t.longitude,n=t.latitude,i=e.recipient,r=i.longitude,s=i.latitude;return{city:this.data.locSearch.city||"",key:"b953f132-26e8-4576-8d1e-017acf3cf676",location:"".concat((r||a)/Math.pow(10,6),",").concat((s||n)/Math.pow(10,6)),page:1,scenario:"GENERAL",region:"CITY",citylimit:!0,pagesize:20,radius:1e3,orderby:"DISTANCE",longitude:(r||a)/Math.pow(10,6),latitude:(s||n)/Math.pow(10,6)}},query:function(e){var t=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(e){if("选择城市"===this.data.locSearch.city)return this.setData({inputFocus:!1}),void this.confirm({message:"请先选择城市",textCancel:"取消",textOK:"确定",cancel:function(){},ok:function(){t.onClickCitySelect()}});this.setData({searchText:e,searching:!0,isSuggest:a});var n=this.t,i=n+1;i===n&&(n=0,i=1),this.t=i,v(Object.assign(this.getCommonParams(),{keyword:e,pagesize:50}),"POST",!0,k).then((function(e){if(t.t===i){var a=e.result.pois.map(t.addrFilter);t.setData({searching:!1,searchResults:a})}})).catch((function(){t.t===i&&t.setData({searching:!1,searchResults:[]})}))}else this.setData({searchText:e,searchResults:[],searching:!1,isSuggest:a})},onSearchSubmit:function(){this.searchText?this.query(this.searchText,!1):this.alert({message:"请输入收货地址",ok:function(){}})},onSearchInput:u((function(e){var t=e.detail.value;this.searchText=t,this.query(t,!0)}),300),onSearchClear:function(){this.setData({searchTextInput:" "}),this.setData({searchTextInput:"",searchText:"",searchResults:[],searching:!1})},onSearchBack:function(){this.setData({showMap:!1})},onTapAddr:function(e){var a=e.currentTarget.dataset,n=a.address,i=a.item,r=i.addr_info,s=i.location.split(","),o=t(s,2),d=o[0],c=o[1],u=d*Math.pow(10,6),h=c*Math.pow(10,6);this.address_admin_list=(r||[]).map((function(e){return{code:e.admin_code,name:e.name,level_info:{level:e.admin_level,desc:e.level_desc}}})),this.address_location=n,this.location={latitude:h,longitude:u},this.setMap({address:n,latitude:h,longitude:u}),this.setData({showMap:!1})},onClickMap:function(){var e=this;return i(a().mark((function t(){var n,i,r,s,o,u,h,l,p,m,f;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=(0,c.getStore)().getState(),i=n.wx,r=i.latitude,s=i.longitude,o=n.recipient,u=o.latitude,h=o.longitude,!(0!==r&&0!==s||""!==h&&""!==u)){t.next=26;break}return t.prev=2,t.next=5,v(Object.assign(e.getCommonParams(),{region:"NEARBY",orderby:"WEIGHT",pagesize:7}),"POST",!0,k);case 5:l=t.sent,p=l.result.pois,e.setData({near:p}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(2),d.default.catReport("get-addrs-fail","获取位置信息失败: ".concat(JSON.stringify("".concat(t.t0))),"warn");case 13:return t.prev=13,m="",t.next=17,g();case 17:f=t.sent,(m=f.result)&&(e.setData({locCity:m}),c.eventBus.fire("city:changed",m)),t.next=26;break;case 22:t.prev=22,t.t1=t.catch(13),d.default.catReport("get-addr-name-fail","获取城市名失败：: ".concat(JSON.stringify("".concat(t.t1))),"warn"),console.error(t.t1);case 26:e.setData({searchTextInput:" "}),e.setData({showMap:!0,addresses:[],searchTextInput:"",searchText:"",searchResults:[],focusedInput:"search"});case 28:case"end":return t.stop()}}),t,null,[[2,10],[13,22]])})))()},onConfirmName:function(){this.data.phone||this.setData({focusedInput:"phone"})},setMap:function(e){var t=e.latitude,a=e.longitude,n=e.address;this.longitude=a,this.latitude=t,this.setData({address:n,validaddress:!0})},onLoad:function(e){var t=this;return i(a().mark((function n(){var i,s,o,d,u,h,l,p,g,m,f,v,x,b,w,P,k,S,y,T,D,C,q,I,N;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=e.from,s=void 0===i?"":i,o=e.action,d=void 0===o?"add":o,u=e.addr_id,h=void 0===u?"":u,l=e.source,p=void 0===l?"mine":l,g=e.poi_id,m=void 0===g?"":g,f=e.poi_id_str,v=void 0===f?"":f,t.onClickCitySelectPre(),t.getCityData(),a.next=5,t.isShuldAddPhonePrefix();case 5:if(t.setData({isShuldAddPhonePrefix:t.isShuldAddPhonePrefix}),t.action=d,t.source=p,t.poi_id=m,t.poi_id_str=v,t.from=s,r.owlErrorManager.append({pageComponent:"addr-add",action:"onLoad",extroInfo:{}}),a.prev=12,"edit"!==d){a.next=30;break}return a.next=16,_({data:{address_view_id:h}});case 16:x=a.sent,b=x.address_info,w=x.address_source,t.id=h,P=b.recipient_name,k=b.gender,S=b.address_name,y=b.house_number,T=b.phone,D=b.longitude,C=b.latitude,q=b.address_location,I=b.address_admin_list,N=b.phone_inter_code,t.address_admin_list=I,t.address_location=q,t.location={latitude:C,longitude:D},t.longitude=D,t.latitude=C,t.bind_type=w,t.metricsFMP({action:d,gender:t.validGender(k),inputName:P,name:P,address:S,inputHouse_number:y,house_number:y,inputPhone:T,phone:T,currPhonePrefix:N},{key:"fst"}),a.next=32;break;case 30:wx.setNavigationBarTitle({title:"新增收货地址"}),t.metricsFMP({},{key:"fst"});case 32:c.eventBus.on("city:changed",(function(){t.setSearchData({city:t.data.locCity})})),t.loading(!1),a.next=39;break;case 36:a.prev=36,a.t0=a.catch(12),console.log("获取地址详情错误",a.t0);case 39:case"end":return a.stop()}}),n,null,[[12,36]])})))()},onUnload:function(){clearTimeout(this.to),this.dispatchUnsetAddrEdit()}}));(0,c.InitPage)(l(S,h),null);
},{isPage:true,isComponent:true,currentFile:'package/addr-add/addr-add.js'});require("package/addr-add/addr-add.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[2,'~'],[[2,'~'],[[7],[3,'customerIdentity']]]],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./package/brand-newer-coupon/components/coupon-item/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var oHB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/components/coupon-item/index.wxml'] = [$gwx1_XC_1, './package/brand-newer-coupon/components/coupon-item/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/components/coupon-item/index.wxml'] = $gwx1_XC_1( './package/brand-newer-coupon/components/coupon-item/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/components/coupon-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/components/coupon-item/index.js";define("package/brand-newer-coupon/components/coupon-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../adapter/index.js"),i=require("../../../../api/index.js"),u=e(require("../../../../utils/throttle.js")),s=o.wxAPI.navigateTo,a=require("../../../../pages/component_base.js"),c=new Map([[0,{btnMode:"received",showMark:!0,text:"去使用"}],[1,{btnMode:"unreceived",showMark:!1,text:"领取"}]]);require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[a],properties:{coupon:{type:Object},customerIdentity:{type:String}},observers:{coupon:function(e,t){e&&(t&&e.coupon_receive_status===t.coupon_receive_status||this.setData({btnStyleObj:c.get(Number(e.coupon_receive_status))}))}},data:{btnStyleObj:{}},methods:{onBtnClick:(0,u.default)((function(){var e=this.properties.coupon,t=c.has(Number(e.coupon_receive_status))&&c.get(Number(e.coupon_receive_status)).btnMode;if(t)return"received"===t?(this.triggerEvent("lxCouponItemReceived",e),void s({url:e.scheme_url})):void this.handleReceiveCoupon()}),150),handleReceiveCoupon:function(){var e=this;return n(t().mark((function n(){var o,u,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.properties.coupon,t.prev=1,u={coupon_id:o.coupon_id,activity_id:o.activity_id,extra_data:JSON.stringify({brandAuthId:o.authId})},t.next=5,(0,i.getThisCoupon)(u);case 5:e.setData({coupon:r(r({},o),{},{coupon_receive_status:0})}),e.triggerEvent("lxCouponItemUnReceived",r(r({},o),{},{result_type:0})),t.next=14;break;case 9:t.prev=9,t.t0=t.catch(1),s=t.t0.msg,e.toast({message:s||"领取失败"}),e.triggerEvent("lxCouponItemUnReceived",r(r({},o),{},{result_type:2}));case 14:case"end":return t.stop()}}),n,null,[[1,9]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'package/brand-newer-coupon/components/coupon-item/index.js'});require("package/brand-newer-coupon/components/coupon-item/index.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-content'])
Z([[7],[3,'coupons']])
Z([3,'lxCouponItemReceived'])
Z([3,'lxCouponItemUnReceived'])
Z([[7],[3,'item']])
Z([[7],[3,'customerIdentity']])
Z([3,'coupon-footer'])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'customerIdentity']]]],[1,1]])
Z([[7],[3,'couponTotalPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./package/brand-newer-coupon/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var fKB=_n('view')
_rz(z,fKB,'class',0,e,s,gg)
var cLB=_v()
_(fKB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_mz(z,'coupon-item',['bind:lxCouponItemReceived',2,'bind:lxCouponItemUnReceived',1,'coupon',2,'customerIdentity',3],[],cOB,oNB,gg)
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=4
_2z(z,1,hMB,e,s,gg,cLB,'item','index','')
var tSB=_n('view')
_rz(z,tSB,'class',6,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,7,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
if(_oz(z,8,e,s,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
}
else{eTB.wxVkey=2
}
eTB.wxXCkey=1
_(fKB,tSB)
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/components/coupon/index.wxml'] = [$gwx1_XC_2, './package/brand-newer-coupon/components/coupon/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/components/coupon/index.wxml'] = $gwx1_XC_2( './package/brand-newer-coupon/components/coupon/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/components/coupon/index.js";define("package/brand-newer-coupon/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{coupons:{type:Object,value:{}},couponTotalPrice:{type:Number,value:0},customerIdentity:{type:String,value:""},informUserType:{type:String,value:""}},data:{},ready:function(){},methods:{onClickBtn:function(){this.triggerEvent("onClickCouponBtn")},lxCouponItemReceived:function(e){this.triggerEvent("lxCouponItemReceived",e&&e.detail)},lxCouponItemUnReceived:function(e){this.triggerEvent("lxCouponItemUnReceived",e&&e.detail)}}});
},{isPage:false,isComponent:true,currentFile:'package/brand-newer-coupon/components/coupon/index.js'});require("package/brand-newer-coupon/components/coupon/index.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ture'])
Z([3,'container'])
Z([3,'content'])
Z([a,[3,'bottom: '],[1,0],[3,'rpx; padding-bottom: '],[[2,'+'],[[7],[3,'keyBorderHeight']],[1,24]],[3,'rpx']])
Z([3,'index'])
Z([3,'formItem'])
Z([[7],[3,'registerData']])
Z([3,'formItem.field_key'])
Z([3,'input-content'])
Z([[2,'==='],[[6],[[7],[3,'formItem']],[3,'field_key']],[1,'phone']])
Z([1,false])
Z([3,'keyboardheightchange'])
Z([3,'onInputChanage'])
Z(z[11])
Z([a,[3,'form-value '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'formItem']],[3,'field_key']],[1,'phone']],[1,'edit-phone-input'],[1,'']]])
Z([[6],[[7],[3,'formItem']],[3,'field_key']])
Z([[2,'&&'],[[7],[3,'userPhone']],[[2,'!'],[[7],[3,'canEditPhone']]]])
Z([[2,'==='],[[7],[3,'focusField']],[[6],[[7],[3,'formItem']],[3,'field_key']]])
Z([3,'true'])
Z([[6],[[7],[3,'formItem']],[3,'field_character_limit']])
Z([[6],[[7],[3,'formItem']],[3,'field_place_holder']])
Z([3,'font-size: 28rpx;color: #BCBCBD;'])
Z([[2,'||'],[[6],[[7],[3,'formItem']],[3,'keyBorderType']],[1,'text']])
Z([[7],[3,'userPhone']])
Z(z[16])
Z([[2,'&&'],[[7],[3,'canEditPhone']],[[7],[3,'verifyCooling']]])
Z([[2,'&&'],[[7],[3,'canEditPhone']],[[2,'!'],[[7],[3,'verifyCooling']]]])
Z([[2,'==='],[[6],[[7],[3,'formItem']],[3,'field_key']],[1,'birthday']])
Z([[7],[3,'showAgreeToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./package/brand-newer-coupon/components/register-modal/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var xWB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var oXB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var fYB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var h1B=_v()
_(fYB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_n('view')
_rz(z,t7B,'class',8,o4B,c3B,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,9,o4B,c3B,gg)){e8B.wxVkey=1
var o0B=_mz(z,'input',['adjustPosition',10,'bindfocus',1,'bindinput',2,'bindkeyboardheightchange',3,'class',4,'data-field',5,'disabled',6,'focus',7,'holdKeyboard',8,'maxlength',9,'placeholder',10,'placeholderStyle',11,'type',12,'value',13],[],o4B,c3B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,24,o4B,c3B,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,25,o4B,c3B,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
_(e8B,o0B)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,26,o4B,c3B,gg)){b9B.wxVkey=1
}
b9B.wxXCkey=1
}
else if(_oz(z,27,o4B,c3B,gg)){e8B.wxVkey=2
}
else{e8B.wxVkey=3
}
e8B.wxXCkey=1
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,6,o2B,e,s,gg,h1B,'formItem','index','formItem.field_key')
var cZB=_v()
_(fYB,cZB)
if(_oz(z,28,e,s,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
_(oXB,fYB)
_(r,oXB)
xWB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/components/register-modal/index.wxml'] = [$gwx1_XC_3, './package/brand-newer-coupon/components/register-modal/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/components/register-modal/index.wxml'] = $gwx1_XC_3( './package/brand-newer-coupon/components/register-modal/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/components/register-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/components/register-modal/index.js";define("package/brand-newer-coupon/components/register-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/toConsumableArray"),r=e(require("../../../utils/rpxTranslate.js")),n=require("../../../../api/index.js"),s=require("../../../../adapter/index.js"),o=require("../../../../pages/component_base.js"),c=s.wxAPI.navigateTo,u={field_key:"phone",field_name:"手机号码",field_place_holder:"请输入手机号",field_required:!0,_local:!0,keyBorderType:"number",field_character_limit:11},l={field_key:"verification_code",field_name:"验证码",field_place_holder:"请输入验证码",field_required:!0,_local:!0,keyBorderType:"number",field_character_limit:-1};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[o],properties:{pageId:{type:String,value:""},registerForm:{type:Array,value:[]},couponTotalPrice:{type:Number,value:0},userPhone:{type:String,value:""},licenseAgreementUrl:{type:String,value:""}},data:{focusField:"name",registerData:[]},ready:function(){var e=wx.getWindowInfo().windowHeight,t=this.data,a=t.registerForm,n=t.registerData,s=t.userPhone;n.push.apply(n,i(a)),n.push(u),s||n.push(l),this.setData({canEditPhone:!s,registerData:this.setCursorSpacing(n),windowHeight:(0,r.default)(Number(e),"rpx"),currDate:this.getCurrDate((new Date).getTime()),time18Ago:this.getCurrDate((new Date).getTime()-5692032e5)})},methods:{checkForm:function(){var e=this.data,t=e.canEditPhone,a=e.isAgree,i=e.userPhone,r=this.phone,n=this.verification_code,s=!0,o="";return t?r&&this.isPhoneNumber(r)?n?a||(this.setData({showAgreeToast:!0}),s=!1,o=4):(this.toast({className:"brand-coupon-toast",message:"请填写验证码"}),s=!1,o=3):(this.toast({className:"brand-coupon-toast",message:"请填写正确的手机号码"}),s=!1,o=r?2:1):i?a||(this.setData({showAgreeToast:!0}),s=!1,o=4):(this.toast({className:"brand-coupon-toast",message:"请填写正确的手机号码"}),s=!1,o=1),{isScuess:s,failReason:o}},getCurrDate:function(e){var t=new Date(e),a=this.fixDate(t.getFullYear()),i=this.fixDate(t.getMonth()+1),r=this.fixDate(t.getDate());return"".concat(a,"-").concat(i,"-").concat(r)},fixDate:function(e){return e<10?"0".concat(e):e},setCursorSpacing:function(e){return e.forEach((function(t,a){t.cursorSpacing=92*(e.length-a-1)+182})),e},keyboardheightchange:function(e){var t=e.detail,a=t.height;t.duration;this.setData({keyBorderHeight:(0,r.default)(Number(a),"rpx")})},onClickDateSelect:function(){this.setData({keyBorderHeight:700})},onClickAgreePromise:function(){c({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(this.data.licenseAgreementUrl)),notNeedAdapter:!1})},countTime:function(){var e=this;this.countTimer=null,this.countTimer=setTimeout((function(){e.setData({verifyCoolTime:e.data.verifyCoolTime-1},(function(){e.data.verifyCoolTime>0?e.countTime():e.setData({verifyCooling:!1,isCompletePhone:e.isPhoneNumber(e.phone)})}))}),1e3)},getPhoneVerifyCode:function(){var e=this;return a(t().mark((function a(){var i,r,o,c,u,l,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,e.data.isCompletePhone){t.next=3;break}return t.abrupt("return");case 3:return console.log("ssssssss",e.phone),t.next=6,(0,n.brandNewUserPhoneVerify)({brandRequest:JSON.stringify({phone:e.phone})});case 6:i=t.sent,r=JSON.parse(i),(o=r.prompt)&&(c=JSON.parse(o),u=c.mobile,e.setData({verifyCoolTime:60,verifyCooling:!0}),e.countTime(),e.toast({message:"验证码已发送"}),e.encryptionPhone=u),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(0),console.log(t.t0),t.t0.data&&(l=JSON.parse(t.t0.data),h=l.request_code,(0,s.Yoda)("antiSpider",Object.assign({redirect:!0,isPositive:!0},{requestCode:h}))),e.toast({className:"brand-coupon-toast",message:t.t0.message||"验证码获取失败，请稍后重试"});case 16:case"end":return t.stop()}}),a,null,[[0,11]])})))()},onClickSubmitNewer:function(){var e=this;return a(t().mark((function a(){var i,r,s,o,c,u,l,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.isSubmitNewering){t.next=2;break}return t.abrupt("return");case 2:if(e.isSubmitNewering=!0,i=e.checkForm(),r=i.isScuess,s=i.failReason,o=!1,c="",u=[],e.data.registerData.forEach((function(e){var t=e.field_key,a=e._local,i=e.field_value;a||u.push({field_key:t,field_value:i||""})})),!r){t.next=28;break}return t.prev=10,l={coupon_page_id:e.data.pageId,phone:e.phone||"",verification_code:e.verification_code||"",register_page_dynamic_field_request_list:u},wx.showLoading(),t.next=15,(0,n.brandNewUserGetCoupon)({brandRequest:JSON.stringify(l)});case 15:c=t.sent,o=!0,t.next=25;break;case 19:t.prev=19,t.t0=t.catch(10),(h=t.t0.message)&&e.toast({className:"brand-coupon-toast",message:h}),o=!1,console.log("=======",t.t0);case 25:return t.prev=25,wx.hideLoading(),t.finish(25);case 28:e.triggerEvent("onClickSubmitNewer",{isSubmitSuccess:r&&o,data:{encryptionPhone:e.encryptionPhone||e.data.userPhone,fieldList:u,failReason:s,registerRes:c}}),e.isSubmitNewering=!1;case 30:case"end":return t.stop()}}),a,null,[[10,19,25,28]])})))()},editPhone:function(){this.data.registerData.push(l),this.setData({canEditPhone:!0,focusField:"phone",isCompletePhone:!1,userPhone:"",registerData:this.setCursorSpacing(this.data.registerData)})},bindDateChange:function(e){var t=this,a=e.detail.value;console.log("时间",a),this.setValue(this.data.registerData,"birthday",a),this.setData({pickerTime:a}),this.setData({focusField:"-1"},(function(){t.setData({focusField:"name"})}))},isPhoneNumber:function(e){return/^1[3|4|5|7|8|9]\d{9}$/.test("".concat(e))},onInputChanage:function(e){var t=e.detail.value,a=e.currentTarget.dataset.field;"phone"===a?(this.phone=t,this.setData({isCompletePhone:this.isPhoneNumber(t)})):"verification_code"===a?this.verification_code=t:this.setValue(this.data.registerData,a,t)},setValue:function(e,t,a){e.forEach((function(e){e.field_key===t&&(e.field_value=a)}))},onClickAgree:function(){this.setData({isAgree:!this.data.isAgree,showAgreeToast:!1})},onClickClose:function(){this.triggerEvent("onClickResisterClose")},onTouchmove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'package/brand-newer-coupon/components/register-modal/index.js'});require("package/brand-newer-coupon/components/register-modal/index.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'coupon-container'])
Z([3,'onNavbarHeightConfirm'])
Z([a,[3,'transition: all .2s ease-out;'],[[2,'?:'],[[7],[3,'navVisible']],[1,'background:#FFF'],[1,'background:transparent']]])
Z([3,'true'])
Z([3,'品牌新客礼'])
Z([3,'text-align: center;font-family: PingFangSC-Regular;font-size: 36rpx;color: #222426;font-weight: 400;'])
Z([[6],[[7],[3,'newerCoupon']],[3,'title_image_url']])
Z([3,'brand-content'])
Z([a,[3,'margin-top: '],[[7],[3,'contentTopDistance']],[3,'rpx;background-color: '],[[6],[[7],[3,'newerCoupon']],[3,'background_color']],[3,';min-height: '],[[7],[3,'contentHeight']],[3,'rpx']])
Z([[7],[3,'isActivtyOver']])
Z([[6],[[7],[3,'newerCoupon']],[3,'inform']])
Z([3,'lxCouponItemReceived'])
Z([3,'lxCouponItemUnReceived'])
Z([3,'onClickCouponBtn'])
Z([[6],[[7],[3,'newerCoupon']],[3,'customer_coupon_package_price']])
Z([[6],[[7],[3,'newerCoupon']],[3,'brand_customer_coupon_list']])
Z([[6],[[7],[3,'newerCoupon']],[3,'customer_identity']])
Z([[6],[[7],[3,'newerCoupon']],[3,'inform_user_type']])
Z([[2,'&&'],[[7],[3,'showRegsiterModal']],[[7],[3,'userPhoneHasGet']]])
Z([3,'onCloseRegsiterModal'])
Z([3,'onClickSubmitBrandNewer'])
Z(z[16])
Z([[6],[[7],[3,'newerCoupon']],[3,'license_agreement_url']])
Z([[7],[3,'pageId']])
Z([[6],[[7],[3,'newerCoupon']],[3,'register_page_dynamic_field_info_list']])
Z([[7],[3,'userPhone']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./package/brand-newer-coupon/index.wxml','./components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
var cDC=e_[x[0]].i
var hEC=e_[x[0]].j
_ai(cDC,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var cGC=_v()
_(r,cGC)
var oHC=_oz(z,1,e,s,gg)
var lIC=_gd(x[0],oHC,e_,d_)
if(lIC){
var aJC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cGC.wxXCkey=3
lIC(aJC,aJC,cGC,gg)
gg.f=cur_globalf
}
else _w(oHC,x[0],1,112)
var tKC=_n('view')
_rz(z,tKC,'class',2,e,s,gg)
var bMC=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',3,'navStyle',1,'showBack',2,'title',3,'titleStyle',4],[],e,s,gg)
_(tKC,bMC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
}
var oNC=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,11,e,s,gg)){xOC.wxVkey=1
}
else{xOC.wxVkey=2
var oPC=_v()
_(xOC,oPC)
if(_oz(z,12,e,s,gg)){oPC.wxVkey=1
}
var fQC=_mz(z,'coupon-content',['bind:lxCouponItemReceived',13,'bind:lxCouponItemUnReceived',1,'bind:onClickCouponBtn',2,'couponTotalPrice',3,'coupons',4,'customerIdentity',5,'informUserType',6],[],e,s,gg)
_(xOC,fQC)
oPC.wxXCkey=1
}
xOC.wxXCkey=1
xOC.wxXCkey=3
_(tKC,oNC)
eLC.wxXCkey=1
_(r,tKC)
var oFC=_v()
_(r,oFC)
if(_oz(z,20,e,s,gg)){oFC.wxVkey=1
var cRC=_mz(z,'register-modal',['bind:onClickResisterClose',21,'bind:onClickSubmitNewer',1,'couponTotalPrice',2,'licenseAgreementUrl',3,'pageId',4,'registerForm',5,'userPhone',6],[],e,s,gg)
_(oFC,cRC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
cDC.pop()
hEC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/brand-newer-coupon/index.wxml'] = [$gwx1_XC_4, './package/brand-newer-coupon/index.wxml'];else __wxAppCode__['package/brand-newer-coupon/index.wxml'] = $gwx1_XC_4( './package/brand-newer-coupon/index.wxml' );
	;__wxRoute = "package/brand-newer-coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/brand-newer-coupon/index.js";define("package/brand-newer-coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../adapter/index.js"),i=require("../../utils/nav.js"),a=e(require("../../pages/base.js")),o=require("../../utils/param.js"),s=e(require("./log.js")),u=e(require("../../utils/throttle.js")),c=require("../../api/index.js"),d=e(require("../utils/rpxTranslate.js")),h=e(require("../../utils/business/errorInfoReport.js")),p=require("../../utils/mix.js"),l=require("../../weapp-redux/index.js").connect,g={data:{pageLoading:{show:!0}},pageName:"brand-newer-coupon",onLoad:function(e){var t=this;this.loading(!1),this.setData({pageLoading:{show:!0}}),e.q?this.queryOptions={pageId:(0,o.getQueryString)(decodeURIComponent(e.q),"pageId"),authId:(0,o.getQueryString)(decodeURIComponent(e.q),"authId")}:this.queryOptions=e,setTimeout((function(){t.fetchBrandCoupon()}),100)},onShow:function(){this._PV(),"brand-newer-coupon-login"===getApp().afterLoginAction&&this.fetchBrandCoupon(!0)},onClickCouponBtn:function(){this.setData({showRegsiterModal:!0}),this._lx_couponGet(),this._lx_authView()},onCloseRegsiterModal:function(){this.setData({showRegsiterModal:!1})},getNewwePhone:function(){var e=this;return n(t().mark((function n(){var r,i,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.newerCoupon.customer_identity,1!==Number(r)){t.next=13;break}return t.prev=2,t.next=5,(0,c.brandNewUserPhone)();case 5:i=t.sent,a=i.mobileMask,e.setData({userPhoneHasGet:!0,userPhone:a}),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(2),e.setData({userPhoneHasGet:!0});case 13:case"end":return t.stop()}}),n,null,[[2,10]])})))()},onShareAppMessage:function(){var e=this.data.newerCoupon.share_data_info,t=e.path;return{title:e.title||"美团闪购",imageUrl:e.image,path:"/".concat(t)}},onClickSubmitBrandNewer:function(e){var t=e.detail,n=t.data,r=t.isSubmitSuccess,i=n.encryptionPhone,a=n.fieldList,o=n.failReason,s=n.registerRes;r&&!s&&this.fetchBrandCoupon(),r&&s&&this.handleBrandCoupon(s),this.setData({showRegsiterModal:!r});var u="",c="";a.forEach((function(e){"name"===e.field_key&&(u=e.field_value),"birthday"===e.field_key&&(c=e.field_value)})),this._lx_authBtnClick({compliance_param:i,kid_birthday:c,kid_name:u}),!r&&o&&this._lx_authToastView(o)},onNavbarHeightConfirm:function(e){var t=e.detail.height,n=wx.getWindowInfo().windowHeight;this.setData({contentHeight:(0,d.default)(Number(n),"rpx")-480,contentTopDistance:480-(0,d.default)(Number(t),"rpx")})},onClickGoHome:function(){(0,i.goMarketHomePage)()},onPageScroll:(0,u.default)((function(e){var t=e.scrollTop;this.setData({navVisible:t>=10})}),10),handleBrandCoupon:function(e){var t=this.queryOptions.pageId;if(e&&"string"==typeof e){(e=JSON.parse(e)).activity_description&&(e.activity_description=e.activity_description.split("\n")),this.setData({newerCoupon:e,pageId:t}),this.getNewwePhone();var n=e,r=n.customer_identity,i=n.pageStatus,a=n.brand_customer_coupon_list,o=n.activity_description;0!==Number(i)&&a&&a.length?(this.setData({isActivtyOver:!1}),1===Number(r)?(this.decide_type=1,this._lx_newerCouponViewInit()):(this._lx_newerCouponViewAfter(),o&&this._lx_activityDescView())):(this.setData({isActivtyOver:!0}),this._lx_activityOver())}},necessaryParamsReady:function(){var e=(0,r.getStore)().getState(),t=e.user,n=e.user.user_id,i=this.data.hasLogin,a=n&&"0"!==String(n);try{!a&&i&&h.default.reportErrorInfo("userid-is-null",JSON.stringify(t))}catch(e){}return a},fetchBrandCoupon:function(e){var i=this;return n(t().mark((function n(){var a,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=i.queryOptions.pageId,o=i.data.hasLogin,i.setData({pageLoading:{show:!0}}),i.error(),!(i.necessaryParamsReady()&&o||e)){t.next=16;break}return t.prev=4,t.next=7,(0,c.brandNewUserCoupon)({brandRequest:JSON.stringify({coupon_page_id:a})});case 7:s=t.sent,i.handleBrandCoupon(s),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(4),i.setPageError();case 14:t.next=18;break;case 16:(0,r.Login)({afterLoginAction:"brand-newer-coupon-login"}),i.setPageError();case 18:i.setData({pageLoading:{show:!1}});case 19:case"end":return t.stop()}}),n,null,[[4,11]])})))()},setPageError:function(){var e=this;this.error({message:"您的手机网络好像不太流畅哦~",img:"no-net",textOK:"重新加载",zindex:1001,ok:function(){wx.showNavigationBarLoading(),e.error({img:"no-net",message:"正在重新加载.."}),e.fetchBrandCoupon()},countDown:0})},lxCouponItemReceived:function(e){this._lx_couponItemReceived(e&&e.detail)},lxCouponItemUnReceived:function(e){this._lx_couponItemUnReceived(e&&e.detail)}};(0,r.InitPage)(p((0,a.default)(g),l((function(e){var t=e.user.token;return{hasLogin:Boolean(t)}}),(function(){return{}})),s.default));
},{isPage:true,isComponent:true,currentFile:'package/brand-newer-coupon/index.js'});require("package/brand-newer-coupon/index.js");$gwx1_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_5 || [];
function gz$gwx1_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'return'])
Z([a,[3,'page-container '],[[2,'?:'],[[2,'==='],[[7],[3,'pageState']],[1,'hot']],[1,'page-white'],[1,'']],[3,' fst-root']])
Z([3,'onNavbarHeightConfirm'])
Z([[2,'+'],[[7],[3,'navBarStyle']],[[2,'?:'],[[2,'!=='],[[7],[3,'pageState']],[1,'search']],[1,'background:#fff'],[1,'']]])
Z([3,'true'])
Z([3,'index-search-bg'])
Z([3,'content'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'searchkey_one']],[3,'text']],[1,'']],[[2,'==='],[[6],[[7],[3,'searchkey_two']],[3,'text']],[1,'']]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'searchkey_one']],[3,'text']],[1,'']],[[2,'!=='],[[6],[[7],[3,'searchkey_two']],[3,'text']],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageState']],[1,'search']],[[2,'!=='],[[7],[3,'fixedType']],[1,1]]],[[6],[[7],[3,'aladdinCard']],[3,'mach_template_id']]],[[2,'!'],[[6],[[7],[3,'aladdinCard']],[3,'isHide']]]])
Z([[6],[[7],[3,'aladdinCard']],[3,'mach_template_id']])
Z([[7],[3,'commPageStyleConfig']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'pageState',[[7],[3,'pageState']]],[[8],'hotLabels',[[7],[3,'hotLabels']]]],[[8],'historyLabels',[[7],[3,'historyLabels']]]],[[8],'isDrug',[1,false]]],[[8],'viewHistoryLabels',[[7],[3,'viewHistoryLabels']]]],[[8],'navbarHeightRpx',[[7],[3,'navbarHeightRpx']]]],[[8],'suggest',[[7],[3,'suggest']]]])
Z([3,'search-guide'])
Z([3,'onViewScroll'])
Z([3,'onScrollBottom'])
Z([1,false])
Z([3,'search-list-container'])
Z(z[5])
Z([1,true])
Z([[2,'!=='],[[7],[3,'pageState']],[1,'search']])
Z([3,'machScrollView'])
Z([3,'300'])
Z([[7],[3,'scrollTop']])
Z(z[5])
Z([a,[3,'top:'],[[7],[3,'navbarHeightRpx']],[3,'rpx;']])
Z([[2,'&&'],[[7],[3,'aladdinCard']],[[6],[[7],[3,'aladdinCard']],[3,'renderTemplateId']]])
Z([3,'sgwx'])
Z([[6],[[7],[3,'aladdinCard']],[3,'string_data']])
Z([3,'wx_sg_search'])
Z([[6],[[7],[3,'aladdinCard']],[3,'renderTemplateId']])
Z([[2,'&&'],[[7],[3,'secondSearchCard']],[[6],[[7],[3,'secondSearchCard']],[3,'string_data']]])
Z([3,'searchSecondFilter'])
Z([a,[3,'height: '],[[2,'?:'],[[6],[[7],[3,'secondSearchCard']],[3,'hasFilterTab']],[1,256],[1,174]],z[26][3]])
Z([3,'mach_template_id'])
Z([3,'secondSearchEvent'])
Z(z[28])
Z([3,'preventDefault'])
Z([[6],[[7],[3,'secondSearchCard']],[3,'string_data']])
Z(z[30])
Z([3,'mach_shangou-supermarket-search-second-search'])
Z([[2,'&&'],[[7],[3,'searchTextCard']],[[6],[[7],[3,'searchTextCard']],[3,'string_data']]])
Z([3,'textSearchSecondFilter'])
Z([3,'height: 65rpx;'])
Z(z[35])
Z(z[36])
Z(z[28])
Z([[6],[[7],[3,'searchTextCard']],[3,'string_data']])
Z(z[30])
Z([3,'mach_shangou-supermarket-search-second-text-search'])
Z([[2,'&&'],[[7],[3,'sortFilterCard']],[[6],[[7],[3,'sortFilterCard']],[3,'string_data']]])
Z([[6],[[7],[3,'sortFilterCard']],[3,'string_data']])
Z([3,'onFilterBarConfirm'])
Z([3,'onFilterBarSwitchButtonClick'])
Z([3,'onSortClick'])
Z([3,'storeFilterBarScrollToTop'])
Z([3,'sortWrap'])
Z([[2,'==='],[[7],[3,'fixedType']],[1,1]])
Z([[7],[3,'loadingSearch']])
Z([[7],[3,'storeFilterBarTopOffset']])
Z(z[26][2])
Z([3,'template_id'])
Z([[2,'&&'],[[7],[3,'dropDownCard']],[[6],[[7],[3,'dropDownCard']],[3,'string_data']]])
Z([3,'downFilter'])
Z([3,'height: 80rpx;'])
Z(z[35])
Z([3,'bg-color-f5f5f6'])
Z([a,[3,'position: '],[[2,'?:'],[[2,'==='],[[7],[3,'fixedType']],[1,1]],[1,'fixed'],[1,'static']],[3,'; z-index: 20;top: '],[[2,'?:'],[[2,'==='],[[7],[3,'fixedType']],[1,1]],[[2,'+'],[[7],[3,'navbarHeightRpx']],[[2,'?:'],[[7],[3,'isHasSortFilter']],[1,60],[1,0]]],[1,0]],[3,'rpx;padding-top: 5rpx;']])
Z([3,'drop_down_filter_search_request'])
Z(z[28])
Z([[6],[[7],[3,'dropDownCard']],[3,'string_data']])
Z(z[30])
Z([3,'mach_shangou-supermarket-search-drop-down-filter-style-1'])
Z([[7],[3,'showDropDownPop']])
Z([[7],[3,'showDropDownGroupCache']])
Z([3,'closePopWindow'])
Z([3,'onDropDownPopConfirm'])
Z([[7],[3,'showDropDownIndex']])
Z([[7],[3,'dropdownHeightRpx']])
Z(z[62])
Z([[7],[3,'module_list']])
Z([3,'union_id'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'module_id']],[1,'searchPage_addressBar']])
Z([3,'onClickAddress'])
Z([3,'loc-container'])
Z(z[62])
Z([3,'transparent'])
Z([3,'onGetLocation'])
Z(z[20])
Z([1,'https://p0.meituan.net/waimaiwxapp/1c58e66372c84f52d631091aafe70196777.png'])
Z([[7],[3,'locName']])
Z([3,'search'])
Z(z[20])
Z([1,400])
Z([3,'dj-d4443aeda6de33cd'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template_id']],[1,'sg_search_noresult_template']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template_id']],[1,'wm_search_fullpage_no_result']])
Z([[9],[[9],[[8],'item',[[6],[[7],[3,'item']],[3,'string_data']]],[[8],'filter',[[7],[3,'codeFilter']]]],[[8],'searchIntent',[[7],[3,'searchIntent']]]])
Z([3,'search-header-noresult-full'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'module_id']],[1,'product_item_card']])
Z([3,'content-view-state'])
Z(z[82])
Z(z[28])
Z([[6],[[7],[3,'item']],[3,'string_data']])
Z(z[30])
Z([3,'mach_shangou-supermarket-search-product-v2-style-1'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'module_id']],[1,'poi_item_card']])
Z(z[101])
Z(z[82])
Z(z[28])
Z(z[104])
Z(z[30])
Z([3,'mach_shangou-supermarket-supermarket-search-poi-style-1'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template_id']],[1,'sg_search_no_result_recommend']])
Z([[9],[[8],'item',[[6],[[7],[3,'item']],[3,'string_data']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'search-recommend-poi'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'mach_template_id']],[1,'supermarket-over-page-search']])
Z([3,'padding-bottom: 16rpx;'])
Z([[6],[[7],[3,'item']],[3,'mach_template_id']])
Z([3,'over_page_search_search_request'])
Z(z[28])
Z(z[104])
Z(z[30])
Z([3,'mach_shangou-supermarket-over-page-search-style-1'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'mach_template_id']],[1,'supermarket-search-user-promotion-filter']],[[6],[[6],[[7],[3,'item']],[3,'string_data']],[3,'code']]])
Z([3,'padding-bottom-16 padding-top-16'])
Z(z[119])
Z([3,'filter_search_request'])
Z(z[28])
Z(z[104])
Z(z[30])
Z([3,'mach_shangou-supermarket-search-user-promotion-filter-style-1'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template_id']],[1,'wm_search_query_correct']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template_id']],[1,'wm_search_recommend_header']])
Z([[2,'!=='],[[7],[3,'fixedType']],[1,3]])
Z([[2,'&&'],[[7],[3,'has_next_page']],[[2,'!'],[[7],[3,'unLoginTipText']]]])
Z([[7],[3,'unLoginTipText']])
Z([3,'onLoginSuccess'])
Z(z[137])
Z([[7],[3,'isIpx']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'illegal']])
Z(z[137])
Z(z[138])
Z(z[137])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_5=true;
var x=['./package/channel-search/channel-search.wxml','./template/search-recommend-poi/search-recommend-poi.wxml','./template/search-guide.wxml','./template/search-header-noresultfull/search-header-noresultfull.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_5_1()
var oTC=_mz(z,'view',['capture-bind:touchstart',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var cUC=e_[x[0]].i
var oVC=e_[x[0]].j
_ai(cUC,x[1],e_,x[0],1,154)
_ai(cUC,x[2],e_,x[0],1,227)
_ai(cUC,x[3],e_,x[0],1,271)
_ic(x[4],e_,x[0],e,s,oTC,gg);
var tYC=_mz(z,'nav-bar',['bind:onNavbarHeightConfirm',3,'navStyle',1,'showBack',2],[],e,s,gg)
var eZC=_mz(z,'view',['class',6,'slot',1],[],e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,8,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,9,e,s,gg)){o2C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
_(tYC,eZC)
_(oTC,tYC)
var lWC=_v()
_(oTC,lWC)
if(_oz(z,10,e,s,gg)){lWC.wxVkey=1
var x3C=_mz(z,'page-header-style',['aladdinCardId',11,'styleData',1],[],e,s,gg)
_(lWC,x3C)
}
var o4C=_v()
_(oTC,o4C)
var f5C=_oz(z,14,e,s,gg)
var c6C=_gd(x[0],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[0],1,2035)
var o8C=_mz(z,'scroll-view',['bindscroll',15,'bindscrolltolower',1,'bounces',2,'class',3,'enableBackToTop',4,'enhanced',5,'hidden',6,'id',7,'lowerThreshold',8,'scrollTop',9,'scrollY',10,'style',11],[],e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,27,e,s,gg)){c9C.wxVkey=1
var xGD=_mz(z,'mach-custom-container',['biz',28,'machData',1,'moduleId',2,'templateId',3],[],e,s,gg)
_(c9C,xGD)
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,32,e,s,gg)){o0C.wxVkey=1
var oHD=_mz(z,'view',['id',33,'style',1],[],e,s,gg)
var fID=_mz(z,'mach-custom-container',['bind:search_second_search_request',36,'biz',1,'catch:touchmove',2,'machData',3,'moduleId',4,'templateId',5],[],e,s,gg)
_(oHD,fID)
_(o0C,oHD)
}
var lAD=_v()
_(o8C,lAD)
if(_oz(z,42,e,s,gg)){lAD.wxVkey=1
var cJD=_mz(z,'view',['id',43,'style',1],[],e,s,gg)
var hKD=_mz(z,'mach-custom-container',['bind:search_second_search_request',46,'biz',1,'machData',2,'moduleId',3,'templateId',4],[],e,s,gg)
_(cJD,hKD)
_(lAD,cJD)
}
var aBD=_v()
_(o8C,aBD)
if(_oz(z,51,e,s,gg)){aBD.wxVkey=1
var oLD=_mz(z,'sort-filter-bar',['apiData',52,'bind:onFilterBarConfirm',1,'bind:onFilterBarSwitchButtonClick',2,'bind:onSortClick',3,'bind:storeFilterBarScrollToTop',4,'id',5,'isFixed',6,'loadingSearch',7,'modalTop',8,'navHeight',9],[],e,s,gg)
_(aBD,oLD)
}
var tCD=_v()
_(o8C,tCD)
if(_oz(z,63,e,s,gg)){tCD.wxVkey=1
var cMD=_mz(z,'view',['id',64,'style',1],[],e,s,gg)
var oND=_mz(z,'view',['class',67,'style',1],[],e,s,gg)
var aPD=_mz(z,'mach-custom-container',['bind:drop_down_filter_search_request',69,'biz',1,'machData',2,'moduleId',3,'templateId',4],[],e,s,gg)
_(oND,aPD)
var lOD=_v()
_(oND,lOD)
if(_oz(z,74,e,s,gg)){lOD.wxVkey=1
var tQD=_mz(z,'pop-window',['apiData',75,'bind:closePopWindow',1,'bind:onDropDownPopConfirm',2,'selectIndex',3,'topOffset',4],[],e,s,gg)
_(lOD,tQD)
}
lOD.wxXCkey=1
lOD.wxXCkey=3
_(cMD,oND)
_(tCD,cMD)
}
var eRD=_v()
_(o8C,eRD)
var bSD=function(xUD,oTD,oVD,gg){
var cXD=_v()
_(oVD,cXD)
if(_oz(z,83,xUD,oTD,gg)){cXD.wxVkey=1
var o8D=_mz(z,'view',['catchtap',84,'class',1],[],xUD,oTD,gg)
var x9D=_mz(z,'location',['backgroundStyle',87,'bind:onGetLocation',1,'hideComponent',2,'icon',3,'locName',4,'locStyle',5,'locationInit',6,'maxWidth',7,'sceneToken',8],[],xUD,oTD,gg)
_(o8D,x9D)
_(cXD,o8D)
}
var hYD=_v()
_(oVD,hYD)
if(_oz(z,96,xUD,oTD,gg)){hYD.wxVkey=1
}
var oZD=_v()
_(oVD,oZD)
if(_oz(z,97,xUD,oTD,gg)){oZD.wxVkey=1
var o0D=_v()
_(oZD,o0D)
var fAE=_oz(z,99,xUD,oTD,gg)
var cBE=_gd(x[0],fAE,e_,d_)
if(cBE){
var hCE=_1z(z,98,xUD,oTD,gg) || {}
var cur_globalf=gg.f
o0D.wxXCkey=3
cBE(hCE,hCE,o0D,gg)
gg.f=cur_globalf
}
else _w(fAE,x[0],1,6340)
}
var c1D=_v()
_(oVD,c1D)
if(_oz(z,100,xUD,oTD,gg)){c1D.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',101,xUD,oTD,gg)
var cEE=_mz(z,'mach-custom-container',['biz',103,'machData',1,'moduleId',2,'templateId',3],[],xUD,oTD,gg)
_(oDE,cEE)
_(c1D,oDE)
}
var o2D=_v()
_(oVD,o2D)
if(_oz(z,107,xUD,oTD,gg)){o2D.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',108,xUD,oTD,gg)
var lGE=_mz(z,'mach-custom-container',['biz',110,'machData',1,'moduleId',2,'templateId',3],[],xUD,oTD,gg)
_(oFE,lGE)
_(o2D,oFE)
}
var l3D=_v()
_(oVD,l3D)
if(_oz(z,114,xUD,oTD,gg)){l3D.wxVkey=1
var aHE=_v()
_(l3D,aHE)
var tIE=_oz(z,116,xUD,oTD,gg)
var eJE=_gd(x[0],tIE,e_,d_)
if(eJE){
var bKE=_1z(z,115,xUD,oTD,gg) || {}
var cur_globalf=gg.f
aHE.wxXCkey=3
eJE(bKE,bKE,aHE,gg)
gg.f=cur_globalf
}
else _w(tIE,x[0],1,7065)
}
var a4D=_v()
_(oVD,a4D)
if(_oz(z,117,xUD,oTD,gg)){a4D.wxVkey=1
var oLE=_n('view')
_rz(z,oLE,'style',118,xUD,oTD,gg)
var xME=_mz(z,'mach-custom-container',['bind:over_page_search_search_request',120,'biz',1,'machData',2,'moduleId',3,'templateId',4],[],xUD,oTD,gg)
_(oLE,xME)
_(a4D,oLE)
}
var t5D=_v()
_(oVD,t5D)
if(_oz(z,125,xUD,oTD,gg)){t5D.wxVkey=1
var oNE=_n('view')
_rz(z,oNE,'class',126,xUD,oTD,gg)
var fOE=_mz(z,'mach-custom-container',['bind:filter_search_request',128,'biz',1,'machData',2,'moduleId',3,'templateId',4],[],xUD,oTD,gg)
_(oNE,fOE)
_(t5D,oNE)
}
var e6D=_v()
_(oVD,e6D)
if(_oz(z,133,xUD,oTD,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(oVD,b7D)
if(_oz(z,134,xUD,oTD,gg)){b7D.wxVkey=1
var cPE=_v()
_(b7D,cPE)
if(_oz(z,135,xUD,oTD,gg)){cPE.wxVkey=1
}
cPE.wxXCkey=1
}
cXD.wxXCkey=1
cXD.wxXCkey=3
hYD.wxXCkey=1
oZD.wxXCkey=1
c1D.wxXCkey=1
c1D.wxXCkey=3
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
b7D.wxXCkey=1
return oVD
}
eRD.wxXCkey=4
_2z(z,81,bSD,e,s,gg,eRD,'item','index','union_id')
var eDD=_v()
_(o8C,eDD)
if(_oz(z,136,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(o8C,bED)
if(_oz(z,137,e,s,gg)){bED.wxVkey=1
var hQE=_mz(z,'view-more-login-bar',['bind:onLoginSuccess',138,'text',1],[],e,s,gg)
_(bED,hQE)
}
var oFD=_v()
_(o8C,oFD)
if(_oz(z,140,e,s,gg)){oFD.wxVkey=1
}
c9C.wxXCkey=1
c9C.wxXCkey=3
o0C.wxXCkey=1
o0C.wxXCkey=3
lAD.wxXCkey=1
lAD.wxXCkey=3
aBD.wxXCkey=1
aBD.wxXCkey=3
tCD.wxXCkey=1
tCD.wxXCkey=3
eDD.wxXCkey=1
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
_(oTC,o8C)
var aXC=_v()
_(oTC,aXC)
if(_oz(z,141,e,s,gg)){aXC.wxVkey=1
var oRE=_v()
_(aXC,oRE)
if(_oz(z,142,e,s,gg)){oRE.wxVkey=1
var cSE=_mz(z,'view-more-login-bar',['bind:onLoginSuccess',143,'text',1],[],e,s,gg)
_(oRE,cSE)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
}
lWC.wxXCkey=1
lWC.wxXCkey=3
aXC.wxXCkey=1
aXC.wxXCkey=3
cUC.pop()
cUC.pop()
cUC.pop()
oVC.pop()
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/channel-search.wxml'] = [$gwx1_XC_5, './package/channel-search/channel-search.wxml'];else __wxAppCode__['package/channel-search/channel-search.wxml'] = $gwx1_XC_5( './package/channel-search/channel-search.wxml' );
	;__wxRoute = "package/channel-search/channel-search";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/channel-search.js";define("package/channel-search/channel-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../@babel/runtime/helpers/asyncToGenerator"),o=e(require("../../utils/business/errorInfoReport.js")),n=require("../../adapter/index.js"),c=require("../../actions/wx.js"),d=require("../../weapp-redux/index.js"),l=e(require("../utils/rpxTranslate.js")),_=e(require("./js/new-process-sort-info.js")),h=e(require("../../utils/throttle.js")),u=require("./categoryTypeUtils.js"),p=require("../../actions/user.js"),g=require("../../pages/base.js"),m=require("../../utils/business/fix-coords.js"),y=require("../../utils/wait.js"),f=require("../../utils/promise-try.js"),S=require("../../utils/mix.js"),v=require("../../utils/ipx.js"),w=require("../../utils/get-poi-id.js"),x=require("../utils/error-code-confirm.js"),T=require("../../utils/param.js").setQueryString,b=require("./js/guide-common.js"),C=b.HistoryLabelsManager,D=b.highLightName,k=b.SearchManager,R=b.Ticket,E=b.updateSuggestGlobalId,P=b.getQwTypeId,I=require("./log.js"),F=require("../../api/analytics.js"),L=F.manual_pv,O=F.event,A=require("./template/search-recommend-poi/search-recommend-poi.js"),M=require("./template/search-header-noresultfull/search-header-noresultfull.js"),H=require("./js/search-param.js"),q=require("../../api/wx.js").getLocation,N=require("../../constants.js").URL_PREFIX,G=n.wxAPI.navigateTo,V=function(e){return(0,n.getStore)().dispatch((0,c.set)(e)),e},j=function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t={},a=e.length-1;a>-1;--a)t[e[a]]=1;return Object.keys(t)},K=require("../../api/index.js"),W=K.searchHot,U=K.searchSuggestV8,B=K.appChannelSearch,Y=12e3,Q=12001,z=12002,X=12003,J=12004,Z=12005,$=require("./constants.js"),ee=require("../../utils/store-search-filter-manager.js"),te=require("../../utils/store-search-statistics-util.js"),ae={latitude:"",longitude:"",orig_latitude:"",orig_longitude:""},re=function(e){var t={},a=e.split("?");if(a.length<=1)return t;for(var r=0,i=(a=a[1].split("&")).length;r<i;r++){var s=a[r].split("=");t[s[0]]=s[1]}return t},ie="",se=!1,oe=!1,ne=!1,ce=!1,de=!1,le={data:{hotLabels:[],historyLabels:C.get(),inputShowClear:!1,keywordValue:"",keywordLabel:"",pageState:$.SEARCH_PAGE_STATE.Hot,suggest:[],terms:[],module_list:[],commPageStyleConfig:null,aladdinCard:null,poilistActvsShown:{},productShown:{},has_next_page:!1,inputFocus:!1,textWidth:{},sortInfo:{},cacheKeyWordOne:{},recommend_poi_length:0,search_poi_length:0,isIpx:v(),query_correct:null,navbarHeightRpx:0,navBarStyle:"",source:"",lx_machExtraData:{},needResetFilter:!0,needResetSecondSearch:!0,codeFilter:[],searchWordType:"",templateDetail:"",mCategoryType:u.categoryType,sortType:0,spuMode:"",filter_codes:"",filter_mapping:"",mEntranceId:"",mSearchSource:"",mSearchGlobalId:"",searchMode:"",userPreferType:"",mTabCode:"",fixedType:0,poiBottomSpuScrollType:0,searchkey_origin:"",searchkey_one:{text:"",code:-1,type:-1},searchkey_two:{text:"",code:-1,type:-1},searchkey_onetemp:{text:"",code:-1,type:-1},searchkey_twotemp:{text:"",code:-1,type:-1},search_showclear:!0,storeFilterBarTopOffset:0,loadingSearch:!1,drugIntent:!1,switch_button:0,fixedHeight:"",isSecondSearchFixed:!1,isHasSortFilter:!1,secondSearchCard:null,secondTextCard:null,sortFilterCard:null,dropDownCard:null,unLoginTipText:"",isNoLogin:!1},page_index:0,recommend_poi_index:0,search_poi_index:0,is_scroll_loading:!1,category_type:u.categoryType,suggest_global_id:E(),isTargetDrugTest:!1,mPreferShowMode:0,showDropDownPop:!1,templateType:null,isDrugFilter:!1,list:[],isInterrelatedOverPage:!1,hasFilterTab:!1,suggestTicket:null,viewObv:null,resultParams:{},unionIds:[],cardTopPosition:{headerModuleHeight:150,secondSearchTop:0,sortFilterTop:0},locationObtain:function(){return s(i().mark((function e(){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,f([q("dj-d4443aeda6de33cd"),y(1e3)]);case 2:case"end":return e.stop()}}),e)})))()},onPreLoad:function(e){var t=e.navigate_type,a=e.search_source;return W({entrance_id:t||u.categoryType,category_type:t||u.categoryType,wm_poi_id_list:"[]",page_index:0,need_region:"[1]",search_source:a})},onClickAddress:function(){this.lxLocationClick(this.searchLocLxParams)},onLoad:function(e){var t=this;return s(i().mark((function a(){var r,o,c,d,l,_,h,p,g,y,f,S,v,w,x,T,b,C,D,E,P,I,F,L,O,A,M,q,N,j,K,W,U;return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.category_type,o=e.keyword,c=void 0===o?"":o,d=e.auto_search,l=void 0!==d&&d,_=e.wxParamData,h=void 0===_?"":_,p=e.loc_auth,g=void 0===p?"1":p,y=e.src_page,f=void 0===y?"":y,S=e.search_source,v=void 0===S?0:S,w=e.utm_source,x=void 0===w?"":w,T=e.source,b=void 0===T?"":T,C=e.navigate_type,D=e.category_text,E=void 0===D?"":D,P=e.sub_category_type,I=e.fromShare,F=void 0!==I&&I,L=c,O=l,A=h,ee.setCallback({removeTagFromPanel:function(e){var a=t.data.searchkey_two;a&&a.type===ee.STICK_TYPE_OVERPAGE_FILTER&&a.code===e&&e&&t.panelKeyReturn()}}),t.pageMetricsHandler=t.startMetricsPoint("page_load_speed"),t.src_page=f,t.search_source=v,t.source=b,t.resultParams={categoryType:C||u.categoryType,navigateType:"p_homepage"===f?u.entranceId:r||u.entranceId,categoryText:decodeURIComponent(E)||"超市便利",searchSource:v||0},t.resultParams.subCategoryType=null!=P?P:"p_homepage"===f?u.secondCategoryType:u.subCategoryType[t.resultParams.categoryType]||t.resultParams.categoryType,H.entranceId=t.resultParams.navigateType,H.categoryType=t.resultParams.categoryType,H.subCategoryType=t.resultParams.subCategoryType;try{L=decodeURIComponent(L)}catch(e){console.error(e)}if(A){A=decodeURIComponent(A),M={slot_list:[],longitude:null,latitude:null,type:null};try{M=JSON.parse(A)}catch(e){}M.slot_list.forEach((function(e){"name"===e.key&&(L=e.value)})),O=!0,M.longitude&&M.latitude&&(q=m(M),N=q.latitude,j=q.longitude,K={latitude:N,longitude:j,orig_latitude:M.latitude,orig_longitude:M.longitude},V(K))}return"1"!==g&&wx.getLocation({_mt:{sceneToken:"dj-d4443aeda6de33cd"},success:function(){G({url:"../channel-search/channel-search?keyword=".concat(L,"&auto_search=true")})},fail:function(e){var a=wx.openSetting;e&&e.errMsg&&-1!==e.errMsg.toLowerCase().indexOf("auth")&&a?t.confirm({message:"为了给您推荐附近的商家商品\n闪购需要您的地理位置",textOK:"去开启",ok:function(){var e;a({success:(e=s(i().mark((function e(a){return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.authSetting["scope.userLocation"]){e.next=5;break}return e.next=4,t.locationObtain();case 4:G({url:"../channel-search/channel-search?keyword=".concat(L,"&auto_search=true")});case 5:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})})},cancel:function(){t.alert({message:"检测到您没打开美团闪购的地理位置权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开地理位置权限"})}}):t.alert({message:"检测到您没打开美团闪购的定位权限，请到设置启用：点击右上角按钮，进入小程序介绍页，再次点击右上角按钮，进入设置页面，打开定位权限"})}}),t.category_type=C||u.categoryType,t.loadHotLabel(),a.next=21,t.loadHistory();case 21:t.setData({keywordLabel:L,source:b}),W=setTimeout((function(){clearTimeout(W),W=null,F&&l||t.setData({inputFocus:!0})}),1e3),t.suggestTicket=new R,U=new k({onInput:function(){t.setData({inputShowClear:Boolean(U.getKeyword()),pageState:"hot"})},onSuggest:function(){t.setData({inputShowClear:Boolean(U.getKeyword())}),t.loadSuggest()}}),t.searchManager=U,O&&(t.utm_source=x,t.onClickSearch({detail:{value:L||""},shareStatus:F&&l?1:0})),(0,n.getUUID)().then((function(e){t.uuid=e,t.globalId=t._getGlobalId()}));case 28:case"end":return a.stop()}}),a)})))()},onShareAppMessage:function(){var e=encodeURIComponent("/package/channel-search/channel-search?keyword=".concat(this.data.keywordValue,"&category_type=").concat(this.category_type,"&auto_search=true&fromShare=true"));return this.data.keywordValue&&this.category_type?{title:"超市便利，最快30分钟送达",path:"".concat(N,"/pages/index/index?redirectUrl=").concat(e)}:{title:"超市便利，最快30分钟送达",path:"".concat(N,"/pages/index/index?from=from_share_channel_search")}},onShow:function(){this.checkLocation();var e=this.data.keywordLabel;this.errorCodeConfirmUnfreezeCallback(),L({c_id:"c_nfqbfvw",val_lab:{label_word:te.commonParams.label_word||e,keyword:te.commonParams.keyword||e,cat_id:te.commonParams.cat_id||this.resultParams.categoryType||0,custom:{label_word:e,qw_type_id:te.commonParams.qw_type_id||P(this.label_type),template_type:te.commonParams.template_type||this.templateType,is_filter_result:te.commonParams.is_filter_result||ee.getFilterResult()||"",filter_type:te.commonParams.filter_type||ee.getAllSelectedFilterCodesStr()||-999,picture_pattern:0,rank_type:this.data.drugIntent?this.data.sortCode||"0":te.commonParams.rank_type||ee.sortCode,stid:te.commonParams.stid,search_log_id:this.searchLocLxParams?this.searchLocLxParams.search_log_Id:"",bu_id:1}}})},checkLocation:function(){var e=(0,n.getStore)().getState().recipient||{latitude:"",longitude:""};if(ae.latitude||ae.longitude){if(e.latitude&&e.longitude&&(ae.latitude!==e.latitude||ae.longitude!==e.longitude)){var t={latitude:e.latitude,longitude:e.longitude,orig_latitude:e.latitude,orig_longitude:e.longitude};ae=r({},e),V(t),this.onGetLocation()}}else ae=r({},e)},onHide:function(){this.addressAlreadyExist=!1},onUnload:function(){this.suggestTicket&&this.suggestTicket.cancel(),this.searchManager&&this.searchManager.destroy()},onGetLocation:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this.data.pageState;"search"!==t||this.addressAlreadyExist||e||(ie=$.LOCATION,this.search())},onLoginSuccess:function(){this.setData({unLoginTipText:"",isNoLogin:!1}),this.onScrollBottom()},_getGlobalId:function(){var e=String(Date.now()).substr(4);try{return this.uuid?"".concat(e).concat(Math.abs(this._hashCode(this.uuid))):e}catch(t){return e}},_hashCode:function(e){for(var t="".concat(e),a=0,r=0,i=t.length,s=0;s<i;s++)a=31*a+t.charCodeAt(r),r+=1,(a>2147483647||a<2147483648)&&(a&=4294967295);return a},newProcessSortInfo:function(e,t){var a={};try{a=(0,_.default)(e,t)||{}}catch(e){console.error(e)}this.setData({sortInfo:a,cacheKeyWordOne:a.keyWordOne||{}})},naviatePoi:function(e,t){G({url:"/pages/restaurant/restaurant?poi_id=".concat(e,"&poi_id_str=").concat(t||"")})},handleIsNotLoadMore:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};null!=e&&this.setData({templateDetail:e.template_detail||0,searchMode:e.search_mode||0,drugBgImage:e.drug_product_background_pic,switchButton:e.switch_button||0,spuMode:e.spu_mode||0,userPreferType:e.user_prefer_type||"",searchIntent:e.search_intent||0})},modifyModuleListItemToNative:function(e){return e},loadSearch:function(){var e=arguments,t=this;return s(i().mark((function s(){var n,c,d,l,_,h,u,p,g,m,y,f,S,v,w,x,b,C,D,k,R,I,F,L,O,A,M,q,N,G,V,j,K,W,U,Y,Q,z,X;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:n=e.length>0&&void 0!==e[0]?e[0]:0,t.list=[],t.setData({loadingSearch:!0}),ne&&wx.showLoading({title:"加载中...",mask:!0}),t.is_scroll_loading=!0,c=[];try{c=JSON.parse(JSON.stringify(t.data.module_list))}catch(e){}return d=t.data.query_correct,l=t.data.isHasSortFilter,_=t.data.isSecondSearchFixed,(se||oe)&&(t.search_global_id=se?E():t.search_global_id,c=[],d=null,t.page_index=0,t.recommend_poi_index=0,t.search_poi_index=0,l=!1,_=!1),h=t.data,u=h.keywordLabel,p=h.sortCode,g=h.needResetFilter,m=h.needResetSecondSearch,y=h.isFixKeyword,f=h.switch_button,S=t.searchManager,t.suggestTicket.cancel(),i.prev=13,v=S.getKeyword()||u,w="",g?ee.clearAllSelectedFilterCodes():w=ee.getAllSelectedFilterCodesStr(),m&&(ee.originGuideQuery="",ee.secondGuideQuery=""),x="search"===t.data.pageState&&t.mPreferShowMode||null,ce&&(f===$.SEARCH_INTENT_POI&&(x=$.SEARCH_INTENT_SPU),f===$.SEARCH_INTENT_SPU&&(x=$.SEARCH_INTENT_POI)),b=!1,C=t.data.fixedType,H.keyword=v,i.next=25,B({entrance_id:t.resultParams.navigateType,category_type:t.resultParams.categoryType,category_text:t.resultParams.categoryText,sub_category_type:t.resultParams.subCategoryType,keyword:v,query_type:0,page_index:t.page_index,page_size:20,activity_filter_codes:w||"",slider_select_data:"",sort_type:t.data.drugIntent?p:ee.sortCode,is_fix_keyword:y||!1,search_global_id:t.search_global_id,filter_mapping:null,show_mode:x,search_source:t.resultParams.searchSource,product_card_page_index:0,product_tag_id:"",search_cursor:t.resultParams.search_cursor||0,search_page_type:t.resultParams.search_page_type||0,filter_item_status:ee.getItemFilterStatus(),agg_style_switch_button:!1,search_need_module:ee.getNeedModule(),originGuideQuery:ee.originGuideQuery,secondGuidedShowText:ee.secondGuideQuery});case 25:D=i.sent,o.default.raptorSetMetric("SG-ChannelSearch-AppChannelSearch-Api-Success",1),t.setData({loadingSearch:!1}),t.resultParams.search_cursor=D.search_cursor,t.resultParams.search_page_type=D.next_search_page_type,k=D.has_next_page,R=D.template,I=D.comm_page_style_config,t.templateType=R,F=(D.module_list||[]).filter((function(e){return $.MODULE_ID_LIST.ProductItemCard.indexOf(e.module_id)>-1?(e.module_id="product_item_card",!0):$.MODULE_ID_LIST.PoiItemCard.indexOf(e.module_id)>-1?(e.module_id="poi_item_card",!0):0===e.template_type&&$.MODULE_WHITE_LIST.indexOf(e.native_template_id)>-1||1===e.template_type&&$.MODULE_WHITE_LIST.indexOf(e.mach_template_id)>-1})),L=D.search_extra_info,O=L&&L.search_log_Id,t.searchLocLxParams={keyword:v,search_log_Id:O},null,te.updateCommonParams({search_global_id:t.search_global_id,cat_id:t.resultParams.categoryType,keyword:v,label_word:u||-999,search_source:t.search_source||"p_homepage",qw_type_id:P(t.label_type)},D),de||(H.templateDetail=D.template_detail,H.searchMode=D.search_mode,t.lxSearchResultView({search_log_Id:O,templateType:H.templateDetail,isSecondResult:ee.getSecondSearch(),secondSource:ee.getSecondSource(),shareStatus:n}),t.unionIds=[]),A=te.getMachCustomValues(),se&&t.handleIsNotLoadMore(D),M=!0,q=null,N=null,G=null,V=null,j=null,F.forEach((function(e){var i=!0;if(!(e.union_id&&t.unionIds.indexOf(e.union_id)>-1)){if(t.unionIds.push(e.union_id),e.string_data?e.string_data="object"===a(e.string_data)?e.string_data:JSON.parse(e.string_data):e.string_data={},1===e.template_type&&$.SG_MACH_WHITE_LIST.HEADER_LIST.indexOf(e.mach_template_id)>-1&&((j=e).renderTemplateId=$.ALADDIN_CARD_TEMPLATE_ID[e.mach_template_id]||""),e.string_data.mach_custom_env_value=r(r({},A),{},{bu_id:1}),e.template_id=0===e.template_type?e.native_template_id:e.mach_template_id,e.search_log_id=O,e.string_data.search_log_id=O,e.string_data.mach_custom_env_value.search_log_id=O,"searchPage_addressBar"===e.module_id)b=!0;else if("product_item_card"===e.module_id){var s=e.string_data&&e.string_data.product?e.string_data.product:null,o=e.string_data&&e.string_data.poi&&e.string_data.poi.poi_id_str?e.string_data.poi.poi_id_str:"";if(s&&s.picture&&(s.picture=t.formatUrl(s.picture,125)),s.scheme&&(s.scheme.indexOf("imeituan://")>-1||s.scheme.indexOf("meituanwaimai://")>-1)){var n=re(s.scheme);n&&n.wmpoiid?(n.extra=n.extra&&"string"==typeof n.extra?JSON.parse(decodeURIComponent(n.extra)):{},n.extra.search_log_id=e.string_data.search_log_id,n.poi_id=n.wmpoiid||s.wm_poi_id,n.spu_id=n.spuid||s.spu_id,n.sku_id=n.sku_id||s.sku_id,n.poi_id_str=n.poi_id_str||o,s.scheme="/pages/restaurant/restaurant?".concat(T(n))):s.scheme=e.string_data.poi.scheme}s&&s.recommend_combo_scope&&s.recommend_combo_scope.recommend_combo_product_list&&(s.recommend_combo_scope.recommend_combo_product_list=s.recommend_combo_scope.recommend_combo_product_list.map((function(e){return e.picture=t.formatUrl(e.picture,48),e.scheme&&(e.scheme.indexOf("imeituan://")>-1||e.scheme.indexOf("meituanwaimai://")>-1)&&(e.scheme=s.scheme),e}))),s.product_tags=s.product_tags.slice(0,20),e.string_data.product=s,e.string_data.is_search_result_main_card=!0}else if("poi_item_card"===e.module_id){if(e.string_data&&e.string_data.pic_url&&(e.string_data.pic_url=t.formatUrl(e.string_data.pic_url,70)),e.string_data&&e.string_data.product_list&&(e.string_data.product_list=e.string_data.product_list.map((function(e){return e.picture=t.formatUrl(e.picture,90),e}))),e.string_data&&e.string_data.sg_kano_tags&&e.string_data.sg_kano_tags.sg_poi_activity_service_tags){var d=e.string_data.sg_kano_tags.sg_poi_activity_service_tags.slice(0,20);d=d.map((function(e){return e.sub_tags&&1===e.sub_tags.length&&(e.sub_tags[0].horizontal_padding=e.sub_tags[0]&&e.sub_tags[0].horizontal_padding?e.sub_tags[0].horizontal_padding:"4"),e})),e.string_data.sg_kano_tags.sg_poi_activity_service_tags=d}else e.string_data&&e.string_data.poi_tags&&(e.string_data.poi_tags=e.string_data.poi_tags.slice(0,20));e.string_data.is_search_result_main_card=!0}else if("sort_filter_bar_module"===e.module_id)e.string_data.showMode=!0,ee.cacheSingleFilter?e.string_data.filter_list=ee.cacheSingleFilter:ee.cacheSingleFilter=e.string_data.filter_list,ee.initSingleFilter(e.string_data),ee.initComprehensiveFilter(ee.cacheComprehensiveFilter),N=e,i=!1,l=!0;else if("supermarket-search-drop-down-filter"===e.template_id){if(w){var _=ee.cacheDropDownFilter&&ee.cacheDropDownFilter.quick_filter_item_list?ee.cacheDropDownFilter.quick_filter_item_list:[];_&&_.length>0&&_.forEach((function(e){e.items&&e.items.length>0?ee.updateSelectedCodeStr(e):ee.updateFilterItem(e)})),e.string_data=ee.cacheDropDownFilter?ee.cacheDropDownFilter:{mach_custom_env_value:A},e.string_data.mach_custom_env_value.currentPos=ee.dropDownFilterIndex}else e.string_data.mach_custom_env_value.density=3.5,e.string_data.mach_custom_env_value.currentPos=0,ee.cacheDropDownFilter=e.string_data;q=e,i=!1}else if("supermarket-search-second-text-search"===e.mach_template_id)G=e,i=!1;else if("wm_search_fullpage_no_result"===e.template_id){var h=ee.getAllSelectedFilterCodesArr();t.setData({codeFilter:h})}else"wm_search_header_no_result"===e.template_id?(e.template_id="sg_search_noresult_template",e.picture=e.no_result_remind_icon||e.only_recommend_remind_icon,e.data=e.string_data,e.string_data&&delete e.string_data):"wm_search_recommend_header"===e.template_id||"wm_shangou_drug_merge_sort_quick_filter_v2"===e.template_id||("supermarket-search-user-promotion-filter"===e.template_id?e.string_data.code?(ee.cachePromotionFilter=e.string_data,e.string_data.mach_custom_env_value.selected=!1):ee.cachePromotionFilter&&(e.string_data=ee.cachePromotionFilter,e.string_data.mach_custom_env_value.selected=!0):"sg_search_no_result_recommend"===e.template_id||"drug-search-noresult-rec-poi"===e.template_id?(e.template_id="sg_search_no_result_recommend",t.convertDynamicTags(e.string_data)):"supermarket-over-page-search"===e.template_id?t.isInterrelatedOverPage=!(!e.string_data||!e.string_data.show_type)&&2===e.string_data.show_type:"supermarket-search-second-search"===e.template_id&&(e.hasFilterTab=(!e.string_data.filter_list||!e.string_data.filter_list.length)&&e.string_data.tab_filter_list&&e.string_data.tab_filter_list.length>0,t.hasFilterTab=e.string_data.filter_list&&e.string_data.filter_list.length>0||e.string_data.tab_filter_list&&e.string_data.tab_filter_list.length>0,V=e,i=!1));if("wm_search_fullpage_no_result"===e.template_id){var u=ee.getAllSelectedFilterCodesArr();t.setData({codeFilter:u})}"searchPage_addressBar"!==e.template_id&&(M=!1),i&&(c.push(e),t.list.push(e))}})),se&&M&&((K=$.NO_RESULT_DATA).template_id=K.native_template_id,K.string_data.mach_custom_env_value=r({},A),c.push($.NO_RESULT_DATA)),te.calculateIndex(c),c.forEach((function(e,a){if("wm_search_query_correct"===e.template_id){var r=e.string_data;e.index=a,t.lxView({val_bid:"b_01Yph",input_word:r.origin_keyword,correct_word:r.query_correct_context,index:a,search_log_id:e.search_log_id})}else if("wm_search_header_no_result"===e.template_id){var i=e.string_data.search_button,s=e.string_data.recommend_entry;if(i&&i.scheme&&i.text&&t.lxView({val_bid:"b_waimai_sg_liy13axl_mv",search_log_id:e.search_log_id,index:e.index}),s)for(var o=0;o<s.length;o++){var n=s[o];n&&1===n.type&&t.lxMge.view({val_bid:"b_waimai_sg_o11u6kx1_mv",search_log_id:e.search_log_id,index:e.index})}}})),t.setPartData(se||oe,!0),(W={fixedType:C,isHasSortFilter:l,isSecondSearchFixed:_,pageState:"search",has_next_page:k,keywordValue:v,inputShowClear:!0,query_correct:d,recommend_poi_length:t.recommend_poi_index,search_poi_length:t.search_poi_index,inputFocus:!1,aladdinCard:j,commPageStyleConfig:I,searchIntent:D.search_intent||0}).navBarStyle=t.getNavBarStyle(W,!1),se||oe?(W.scrollTop=0,C=V?2:G?3:N||q?1:0,W.fixedType=C,W.secondSearchCard=V,W.searchTextCard=G,W.sortFilterCard=N,W.dropDownCard=q):W.aladdinCard=t.data.aladdinCard,W.aladdinCard&&(W.fixedType=$.SEARCH_FIXED_TYPE.Default),se&&t.lxSortView({codes:p,search_keyword:v,tgt_stids:A.stid,search_log_id:O}),t.setData(W,(function(){setTimeout((function(){t.calculateCardTopPosition()}),1500)})),(se||oe)&&b&&"search"===t.data.pageState&&t.lxLocationView(t.searchLocLxParams),410===D.login_code&&(U=se&&M||!k?"登录后体验完整服务":"登录后查看更多结果",t.setData({unLoginTipText:U,isNoLogin:!0})),k&&!M&&D.module_list.length-F.length>=7&&t.reportNoMachRender(D.module_list),i.next=70;break;case 63:i.prev=63,i.t0=i.catch(13),Y=i.t0||{},Q=Y.code,z=Y.message,X=Y.data,wx.hideLoading(),t.is_scroll_loading=!1,100===Q?t.handleErrorCode100(X):t.errorCodeConfirmShow(Q,"请求异常，稍后重试"),Q?o.default.raptorSetMetric("SG-ChannelSearch-AppChannelSearch-Api-Fail",1,{code:Q,message:z}):o.default.reportErrorInfo("sg-channelSearch-appChannelSearch-api-error",i.t0);case 70:case"end":return i.stop()}}),s,null,[[13,63]])})))()},reportNoMachRender:function(e){var t=e.map((function(e){return e.module_id})).join(",");t&&o.default.catReport("sg-channel-search-no-result",{module_list_module_ids:t},"warn")},handleErrorCode100:function(e){var t=$.SEARCH_PAGE_STATE.Illegal,a="",r="抱歉，没有找到相关的商品和商户",i="换个关键词试试吧";e.module_list?(H.templateDetail=e.template_detail,e.module_list.map((function(e){var t=e.string_data;if("string"==typeof e.string_data)try{t=JSON.parse(e.string_data)}catch(e){t={}}return"forbidden_info_module"===e.module_id?(r=t.forbidden_remind_context,i=t.forbidden_additional_context):"wm_search_forbidden"===e.native_template_id&&(a=t.forbidden_icon||"",r=t.forbidden_remind_context,i=t.forbidden_additional_context),e}))):e.forbidden_remind_context&&(r=e.forbidden_remind_context,i=e.forbidden_additional_context),this.unionIds=[];var s={forbiddenRemindontext:r,forbiddenAdditionalContext:i,forbiddenIcon:a,pageState:t};410===e.login_code&&(s.unLoginTipText="登录后体验完整服务",s.isNoLogin=!0),this.setData(s)},getNavBarStyle:function(e,t){if(e.pageState===$.SEARCH_PAGE_STATE.Search){var a="padding-bottom:10rpx;",r=e.aladdinCard&&e.aladdinCard.mach_template_id;return a+=!t&&r?"background: transparent;":"background: #F5F5F6"}return"background: #FFFFFF"},resetSearchParams:function(){switch(se=!1,oe=!1,ne=!1,ce=!1,de=!1,ie){case $.HOT_WORD:case $.SUGGEST_WORD:case $.CONFIRM_SEARCH:case $.NO_RESULT_SEARCH:case $.CORRECT:case $.KEYWORD_DELETE:case $.CHANGE_CARD:case $.LOCATION:se=!0,oe=!0,ne=!0,this.page_index=0,this.setData({needResetFilter:!0,needResetSecondSearch:!0}),this.setData({scrollTop:-1});break;case $.SECOND_FILTER:case $.CONFIRM_FILTER:case $.SEAL_FILTER:case $.CLICK_SORT:case $.OVER_PAGE_FILTER:case $.DROP_DOWN_FILTER_CONFIRM:case $.DROP_DOWN_FILTER:ce=!0,oe=!0,ne=!0,this.setData({scrollTop:-1,needResetFilter:!1,needResetSecondSearch:!1}),this.page_index=0;break;case $.RESET_FILTER:oe=!0,ne=!0,this.page_index=0,this.setData({scrollTop:-1,needResetFilter:!0,needResetSecondSearch:!0});break;case $.KEY_CLICK_FILTER:case $.KEY_CLICK_SORT:oe=!0,ne=!0,this.page_index=0,this.setData({scrollTop:-1,needResetFilter:!0,needResetSecondSearch:!0});break;case $.MORE:de=!0,this.setData({needResetFilter:!1,needResetSecondSearch:!1});break;case $.OVER_PAGE_SEARCH:ce=!0,oe=!0,ne=!0,this.page_index=0,this.setData({scrollTop:-1,needResetFilter:!0,needResetSecondSearch:!0});break;case $.SECOND_SEARCH:oe=!0,ne=!0,ce=!0,this.setData({scrollTop:-1,needResetFilter:!1,needResetSecondSearch:!1}),this.page_index=0}ie="",(se||oe)&&(this.fixedOrder=[])},formatUrl:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:125;if("string"==typeof e){var a=e.split("meituan.net");if(2===a.length){var r=a[1].split("@"),i="".concat(a[0],"meituan.net").concat(r[0],"@").concat(2*t,"w_80q");return i&&r[1]&&(i+="@".concat(r[1])),i}return e}return e},setPartData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=t?[]:this.data.module_list,i=this.list.length>13?this.list.splice(0,10):this.list.splice(0),s=r.length,n=i.length,c={};if(s)for(var d=0;d<n;d++){var l="module_list[".concat(s+d,"]");c[l]=i[d]}else c={module_list:i};this.setData(c,(function(){e.is_scroll_loading=!1,wx.hideLoading(),e.recommendPoiView(r,r.concat(i)),c&&a&&o.default.raptorSetMetric("SG-ChannelSearch-AppChannelSearch-Rendered-Success",1)}))},listenCardTop:function(e){var t=e.detail.scrollTop;if(this.data.aladdinCard){var a=this.data.aladdinCard,i=this.cardTopPosition.headerModuleHeight-88;a.isHide=!1;var s={};t>=i?(s.navBarStyle=this.getNavBarStyle(this.data,!0),a.isHide=!0,this.data.secondSearchCard?t>this.cardTopPosition.secondSearchTop?(s.fixedType=$.SEARCH_FIXED_TYPE.SecondSearch,s.isSecondSearchFixed=!0,this.sentEventToMach("wx_second_search_fixed_top",{isFixed:!0})):(s.fixedType=$.SEARCH_FIXED_TYPE.Default,s.isSecondSearchFixed=!1,this.sentEventToMach("wx_second_search_fixed_top",{isFixed:!1})):this.data.sortFilterCard&&(s.fixedType=t>this.cardTopPosition.sortFilterTop?$.SEARCH_FIXED_TYPE.FixedSortFilterBar:$.SEARCH_FIXED_TYPE.Default)):t<i&&(s.navBarStyle=this.getNavBarStyle(this.data,!1),s.fixedType=$.SEARCH_FIXED_TYPE.Default,this.hasFilterTab&&(this.sentEventToMach("wx_second_search_fixed_top",{isFixed:!1}),s.isSecondSearchFixed=!1)),this.setData(r(r({},s),{},{aladdinCard:a}))}else if(this.hasFilterTab){var o=(0,l.default)(160,"px");t>o&&!this.data.isSecondSearchFixed?(this.setData({isSecondSearchFixed:!0}),this.sentEventToMach("wx_second_search_fixed_top",{isFixed:!0})):t<=o&&this.data.isSecondSearchFixed&&(this.setData({isSecondSearchFixed:!1}),this.sentEventToMach("wx_second_search_fixed_top",{isFixed:!1}))}},calculateCardTopPosition:function(){var e=this;if(this.data.aladdinCard){var a=wx.createSelectorQuery().in(this);a.select("#aladdinCard").boundingClientRect(),a.select("#searchSecondFilter").boundingClientRect(),a.select("#sortWrap").boundingClientRect(),a.exec((function(a){var r=t(a,3),i=r[0],s=r[1],o=r[2];if(e.data.aladdinCard&&i&&(e.cardTopPosition.headerModuleHeight=i.height,e.setData({"commPageStyleConfig.pageHeaderHeight":i.height+88})),e.data.secondSearchCard&&e.data.secondSearchCard.hasFilterTab&&s){var n=s.height/2;e.cardTopPosition.secondSearchTop=s.top+n-78}e.data.sortFilterCard&&o&&(e.cardTopPosition.sortFilterTop=o.top-88)}))}},onViewScroll:(0,h.default)((function(e){this.closePopWindow(),this.listenCardTop(e)}),17),onClickHot:function(e){var t=e.currentTarget.dataset,a=t.item,r=t.history,i=a.label_type,s=a.wm_poi_id,o=a.search_keyword,n=a.index,c=a.poi_id_str;switch(i){case Y:case X:this.naviatePoi(s,c);break;case Q:case J:case z:case Z:default:this.setData({keywordValue:o,inputShowClear:!0}),this.searchManager.search(o),this.setLabelType(i),ie=$.HOT_WORD,this.search()}var d=this.data,l=d.historyLabels,_=d.tgt_stids,h=void 0===_?"":_,u=C.add(a);u!==l&&this.setData({historyLabels:u}),r&&O({val_bid:"b_0ugD5",event_type:"click",cat_id:this.category_type,val_lab:{index:n,stid:h,keyword:o,poi_id:w(s,c),custom:{qw_type_id:P(i)}}})},setLabelType:function(e){this.label_type=e},onClickSuggestWord:function(e){var t=e.currentTarget.dataset,a=t.suggest,r=t.index,i=t.item;this.setData({keywordValue:i,inputShowClear:!0}),this.searchManager.search(i),this.setLabelType(z),ie=$.SUGGEST_WORD,this.search();var s=this.data,o=s.tgt_stids,n=void 0===o?"":o,c=s.terms,d=(void 0===c?[]:c)[0]||"",l=a.type,_=void 0===l?"":l,h=a.wm_poi_id,u=void 0===h?"":h,p=a.poi_id_str,g=void 0===p?"":p,m=a.suggest_global_id,y=void 0===m?"":m,f=a.suggest_log_id,S=void 0===f?"":f,v=a.content;O({val_bid:"b_HPP0w",event_type:"click",val_lab:{stid:n,keyword:void 0===v?d:v,word_index:r||0,suggest_global_id:y,input_word:d,suggest_log_id:S,poi_id:w(u,g),distance:"",min_total:"",ship_type:"",delivery_fee:"",status:"",pattern:0,index:r||0,result_type:"-999",sug_tag:"-999",qw_type_id:P(_),if_med_poi:0,cat_id:this.resultParams.categoryType,sec_cat_id:this.resultParams.subCategoryType}});var x=this.data.historyLabels,T=C.add({label_type:z,search_keyword:i,label_name:i});T!==x&&this.setData({historyLabels:T})},onClickSuggestShop:function(e){var t=this,a=e.currentTarget.dataset,r=a.suggest,i=a.index,s=a.item,o=a.id,n=a.poiIdStr,c=this.data,d=c.historyLabels,l=c.tgt_stids,_=c.terms,h=(void 0===_?[]:_)[0]||"",u=C.add({label_type:Y,search_keyword:s,label_name:s,wm_poi_id:o,poi_id_str:n});u!==d&&this.setData({historyLabels:u});var p=r.type,g=void 0===p?"":p,m=r.label_type,y=void 0===m?"":m,f=r.search_keyword,S=void 0===f?"":f,v=r.content,x=void 0===v?h:v,T=r.suggest_global_id,b=void 0===T?"":T,D=r.suggest_log_id,k=void 0===D?"":D,R=r.poi_addition_info,E=void 0===R?{}:R,I=E.distance,F=void 0===I?"":I,L=E.min_price_tip,A=void 0===L?"":L,M=E.delivery_type,H=void 0===M?"":M,q=E.shipping_fee_tip,N=void 0===q?"":q,G=E.status,V=void 0===G?"":G;O({val_bid:"b_0uLTG",event_type:"view",val_lab:{keyword:S,poi_id:w(o,n),custom:{qw_type_id:P(y)}}}),O({val_bid:"b_HPP0w",event_type:"view",val_lab:{stid:l,keyword:x,word_index:i||0,suggest_global_id:b,input_word:h,suggest_log_id:k,poi_id:w(o,n),distance:F,min_total:A,ship_type:H,delivery_fee:N,status:V,pattern:0,index:i||0,result_type:"-999",sug_tag:"-999",qw_type_id:P(g),if_med_poi:0,cat_id:this.resultParams.categoryType,sec_cat_id:this.resultParams.subCategoryType}}),setTimeout((function(){t.naviatePoi(o,n)}),80)},loadHotLabel:function(){var e=this;return s(i().mark((function t(){var a,r,s,n,c,d,l;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=e.category_type,t.next=4,e.onPreLoad({navigate_type:a,search_source:e.search_source});case 4:r=t.sent,s=r.labels_tgt_stids,n=r.scene_type,o.default.raptorSetMetric("SG-ChannelSearch-SearchHot-Api-Success",1),e.metricsFMP({labels_tgt_stids:s,scene_type:n},{key:"fst"},(function(){s&&n&&o.default.raptorSetMetric("SG-ChannelSearch-SearchHot-Rendered-Success",1)})),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(0),c=t.t0||{},d=c.code,l=c.message,e.toast({message:l}),d?o.default.raptorSetMetric("SG-ChannelSearch-SearchHot-Api-Fail",1,{code:d,message:l}):o.default.reportErrorInfo("sg-channelSearch-searchHot-api-error",t.t0);case 16:return t.prev=16,e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.end(),t.finish(16);case 19:e.loading(!1);case 20:case"end":return t.stop()}}),t,null,[[0,11,16,19]])})))()},onClickDelete:function(){var e=this;this.confirm({message:"清除历史记录？",ok:function(){e.setData({historyLabels:C.clear()})}})},loadHistory:function(){var e=this;return s(i().mark((function t(){var a;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,C.getAsync();case 3:a=t.sent,e.setData({historyLabels:a}),a.forEach(e.lxHisView),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),t,null,[[0,8]])})))()},onSearchInput:function(e){var t=e.detail.value;t||(this.suggest_global_id=E(),this.globalId=this._getGlobalId()),this.searchManager&&this.searchManager.input(t)},loadSuggest:function(){var e=this;return s(i().mark((function t(){var a,s,c,d,l,_,h,p,g,m,y,f,S,v,x,T,b;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=(0,n.getStore)().getState(),s=a.user.token,e.setData({keywordValue:e.searchManager.getKeyword()}),s){t.next=4;break}return t.abrupt("return");case 4:if(t.prev=4,c=e.suggestTicket,d=c.get(),l=e.suggest_global_id,e.searchManager.getKeyword()){t.next=11;break}return e.setData({pageState:"hot",suggest:[]}),t.abrupt("return");case 11:return _=e.category_type||u.categoryType,t.next=14,U({keyword:e.searchManager.getKeyword(),category_type:_,entrance_id:_,suggest_global_id:l,search_source:e.search_source});case 14:h=t.sent,p=h.terms,g=h.suggest,m=h.tgt_stids,y=h.log_field,o.default.raptorSetMetric("SG-ChannelSearch-SearchSuggestV8-Api-Success",1),e.setData({tgt_stids:m}),c.valid(d)&&(f=j(p),S=(y||{}).suggest_log_id,g&&g.length,(v=(g&&g instanceof Array?g:[]).filter((function(e){return 2!==e.type})).map((function(e,t){var a=e.type,i=e.content,s=e.poi_addition_info,o=e.query_addition_info,n=s||{},c=n.wm_poi_id,d=void 0===c?"":c,h=n.poi_id_str,u=void 0===h?"":h,g=n.status,y=n.status_desc,v=n.shipping_time_info,x=n.label_info,T=n.delivery_type,b=n.distance,C=n.shipping_fee_tip,k=n.min_price_tip,R=v||{},E=R.in_shipping_time,P=R.reservation_status,I=R.status_content,F=R.desc_content,L=(x&&x[0]||{}).content,A=o||{},M=A.type,H=A.resultNum,q=void 0===H?"":H,N=r(r({},e),{},{suggest_global_id:l,suggest_log_id:S}),G=D(i,f),V={},j="";(L||1===T)&&(j="80%"),L||1===T||(j="90%"),L&&1===T&&(j="66%");var K=p[0]||"";if(O({val_bid:"b_4zRnQ",event_type:"view",val_lab:{stid:m,keyword:i,cat_id:_,sec_cat_id:_,if_med_poi:0,word_index:t||0,suggest_global_id:l,input_word:K,suggest_log_id:S,poi_id:w(d,u),distance:b,min_total:k,ship_type:T,delivery_fee:C,status:g,pattern:0,qw_type_id:M,index:t||0,result_type:"-999",sug_tag:"-999"}}),0===a){var W="";return 1===g&&(W=1===E?"deliverying":1===P?"only":"booking"),3===g&&(W="breaking"),V={status:W,min_price_tip:k,shipping_fee_tip:C,distance:b,status_content:I,desc_content:3===g?y:F},r(r({},N),{},{orign:i,wm_poi_id:d,poi_id_str:u,wm_poi_name:G,wm_poi_discount:L||"",delivery_type:T,wm_poi_business_status:V,wm_poi_name_width_percent_style:j})}return r(r({},N),{},{orign:i,type:M,query:G,result_num:q,wm_poi_query_width_percent_style:q?"70%":"90%"})}))).length>0?e.setData({pageState:"suggest",suggest:v,terms:p},(function(){o.default.raptorSetMetric("SG-ChannelSearch-SearchSuggestV8-Rendered-Success",1)})):e.setData({pageState:"hot",suggest:[]})),t.next=31;break;case 24:t.prev=24,t.t0=t.catch(4),x=t.t0||{},T=x.code,b=x.message,T?o.default.raptorSetMetric("SG-ChannelSearch-SearchSuggestV8-Api-Fail",1,{code:T,message:b}):o.default.reportErrorInfo("sg-channelSearch-searchSuggestV8-api-error",t.t0),e.setData({pageState:"hot",suggest:[]}),console.error(b),e.errorCodeConfirmShow(T);case 31:case"end":return t.stop()}}),t,null,[[4,24]])})))()},onClickSearch:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=this.data,a=t.historyLabels,r=t.keywordLabel,i=t.inputShowClear,s=this.searchManager;if(i||r){var o=e&&e.detail&&e.detail.value?e.detail.value:this.data.keywordValue;this.searchManager.search(o);var n=s.getKeyword(),c=n||r,d=null,l=null;if(this.data.searchkey_onetemp&&this.data.searchkey_twotemp&&(d="".concat(this.data.searchkey_onetemp.text," ").concat(this.data.searchkey_twotemp.text)),c&&d&&c===d){l=1===this.data.searchkey_twotemp.code||3===this.data.searchkey_twotemp.code?this.data.searchkey_twotemp.text:this.data.searchkey_onetemp.text,this.setData({keywordValue:l,searchkey_one:{text:this.data.searchkey_onetemp.text,code:this.data.searchkey_onetemp.code,type:this.data.searchkey_onetemp.type},searchkey_two:{text:this.data.searchkey_twotemp.text,code:this.data.searchkey_twotemp.code,type:this.data.searchkey_twotemp.type},search_showclear:!1});C.add({label_type:z,search_keyword:l,label_name:l});ie=$.SECOND_SEARCH}else{ie=$.CONFIRM_SEARCH;var _=C.add({label_type:z,search_keyword:c,label_name:c}),h={inputFocus:!1,needResetFilter:!0,needResetSecondSearch:!0};_!==a&&(h.historyLabels=_),n&&(h.keywordValue=n),this.setData(h)}this.setLabelType(z),this.search(e.shareStatus);var u=e&&"confirm"===e.type?1:2;this.lxSearchClick(c,n,u)}},onScrollBottom:function(){if(!this.data.isNoLogin&&!this.is_scroll_loading)return this.list&&this.list.length?(this.is_scroll_loading=!0,void this.setPartData()):void(this.data.has_next_page&&(this.page_index=this.page_index+1,ie=$.MORE,this.search()))},onDeleteKey:function(){var e=this;this.searchManager.reset(),this.suggestTicket.cancel(),this.globalId=this._getGlobalId(),ee.uploadSecondSource(0),setTimeout((function(){e.setData({pageState:"hot",keywordValue:"",inputFocus:!0,inputShowClear:!1})}),100)},search:function(e){this.is_scroll_loading||(this.resetSearchParams(),this.loadSearch(e))},getReportData:function(){var e=this.data.keywordLabel;return{cid:"c_nfqbfvw",val:{label_word:e,keyword:e}}},onClickKeyWord:function(e){var t=e.detail,a=t.index,r=t.item,i=this.data.sortInfo,s=this.data.cacheKeyWordOne,o=void 0===s?{}:s;i.open=!1,i.currentKeyWordIndex=a,i.currentSortListItemIndex=-1,i.keyWordOne=o,this.isDrugFilter=!0,this.setData({sortInfo:i,sortCode:r.code}),ie=$.KEY_CLICK_FILTER,this.search()},onClickFixedSortList:function(e){var t=e.detail,a=t.index,r=t.item,i=this.data.sortInfo;i.open=!1,i.currentKeyWordIndex=0,i.currentSortListItemIndex=a,i.keyWordOne=r,this.setData({sortInfo:i,sortCode:r.code}),this.isDrugFilter=!0,ie=$.KEY_CLICK_SORT,this.search()},onClickFixedBlank:function(){var e=this.data.sortInfo;e.open=!1,this.setData({sortInfo:e})},handleSortReset:function(){var e=this.data,t=e.sortInfo,a=void 0===t?{}:t,r=e.cacheKeyWordOne,i=void 0===r?{}:r;a.open=!1,a.currentKeyWordIndex=0,a.currentSortListItemIndex=0,a.keyWordOne=i,this.setData({sortInfo:a,sortCode:i.code})},handleFilterCodeReset:function(){this.setData({needResetFilter:!1})},onNavbarHeightConfirm:function(e){var t=e.detail;this.setData({navbarHeightRpx:(0,l.default)(t.height,"rpx")})},sentEventToMach:function(e,t){n.eventBus.fire("broadcastEventBetweenWeappContainer",{messageName:e,messageData:t})},drop_down_filter_search_request:function(e){var t=this,a=e.detail.selected_item_index,r=ee.cacheDropDownFilter&&ee.cacheDropDownFilter.quick_filter_item_list&&ee.cacheDropDownFilter.quick_filter_item_list[a]?ee.cacheDropDownFilter.quick_filter_item_list[a]:{};if(r.items){ee.showDropDownGroupCache=r,ee.lastDropDownPopIndex!==a?(ee.showDropDownPop=!0,ee.lastDropDownPopIndex=a):(ee.showDropDownPop=!ee.showDropDownPop,ee.lastDropDownPopIndex=-1),this.setFilterGroupOpenState(r,a,ee.showDropDownPop);var i=wx.createSelectorQuery();i.select("#downFilter").boundingClientRect(),i.selectViewport().scrollOffset(),i.exec((function(e){var i=(0,l.default)(e&&e[0]&&e[0].top?e[0].top:0,"rpx");t.setData({showDropDownPop:ee.showDropDownPop,showDropDownGroupCache:r,showDropDownIndex:a,dropdownHeightRpx:i||t.data.navbarHeightRpx})}))}else{this.closePopWindow(),ee.onDropDownFilterSelectedItem(r,a),r.isSelected=ee.getAllSelectedFilterCodesArr().indexOf(r.code)>-1;var s={currentPos:a,isSelected:r.isSelected,needShowDot:!1};this.sentEventToMach("refresh_single_filter_item",s),this.setLabelType(z),ie=$.DROP_DOWN_FILTER,this.search()}},over_page_search_search_request:function(e){var t=e.detail.selected_item;this.stickToPanel({text:t.search_text,code:-1,type:ee.STICK_TYPE_OVERPAGE_SEARCH}),this.setData({keywordValue:t.search_text}),this.searchManager.search(t.search_text),this.setLabelType(z),ie=$.OVER_PAGE_SEARCH,ee.uploadSecondSource(this.isInterrelatedOverPage?4:2),this.search()},over_page_filter_search_request:function(e){var t=e.detail.selected_item;this.stickToPanel({text:t.text,code:t.code,type:ee.STICK_TYPE_OVERPAGE_FILTER}),ee.onOverPageFilterSelected(t.code),this.setLabelType(z),ie=$.OVER_PAGE_FILTER,this.search()},filter_search_request:function(e){var t=e.detail.selected_filter_code;ee.onPromotonFilterSelected(t),this.setLabelType(z),ie=$.SEAL_FILTER,this.search()},onClickCorrectFix:function(e){var t=e.currentTarget.dataset.item;this.lxClick({val_bid:"b_ajOAm",input_word:t.query_correct_context,correct_word:t.origin_keyword,search_log_id:t.search_log_id,index:t.index}),this.setData({isFixKeyword:!0}),this.setLabelType(z),ie=$.CORRECT,this.search()},stickToPanel:function(e){var t=this.data,a=t.searchkey_origin,r=t.searchkey_one,i=t.searchkey_two,s=t.keywordValue;ee.onTagStickToPanel(e,s),""===a&&this.setData({searchkey_origin:s}),""===r.text&&""===i.text?this.setData({searchkey_one:{text:s,code:-1,type:-1},searchkey_two:{text:e.text,code:e.code,type:e.type},search_showclear:!1}):this.setData({searchkey_one:i,searchkey_two:{text:e.text,code:e.code,type:e.type},search_showclear:!1})},panelKeyReturn:function(){var e=this.data,t=e.searchkey_one,a=e.searchkey_two;this.setData({keywordValue:"".concat(t.text," ").concat(a.text),searchkey_onetemp:{text:t.text,code:t.code,type:t.type},searchkey_twotemp:{text:a.text,code:a.code,type:a.type},searchkey_one:{text:"",code:"",type:""},searchkey_two:{text:"",code:"",type:""},search_showclear:!0})},delPanelKey:function(){var e=this.data,t=e.searchkey_two,a=e.searchkey_one;this.setData({keywordValue:a.text,searchkey_one:{text:"",code:"",type:""},searchkey_two:{text:"",code:"",type:""},search_showclear:!0}),ee.onTagRemoveFromPanel(t),this.searchManager.search(a.text),this.setLabelType(z),ie=$.KEYWORD_DELETE,ee.uploadSecondSource(0),this.search()},secondSearchEvent:function(e){var t=e.detail.selected_item;this.stickToPanel({text:t.showText,code:-1,type:ee.STICK_TYPE_SECOND_SEARCH}),this.setData({keywordValue:t.secondGuidedQuery}),this.searchManager.search(t.secondGuidedQuery),this.setLabelType(z),ie=$.SECOND_SEARCH,ee.uploadSecondSource(1),this.search()},resetFilterEvent:function(){this.setLabelType(z),ie=$.RESET_FILTER,this.search()},onSearchClick:function(e,t,a){var r=this.data.keywordValue;this.lxClick({val_bid:"b_waimai_sg_zl9lnbxb_mc",last_keyword:r,keyword:e,recommend_word:e,item_index:t,search_log_id:a.search_log_id,index:a.index}),this.setData({keywordValue:e,inputShowClear:!0}),this.searchManager.search(e),ie=$.NO_RESULT_SEARCH,this.search()},onResultButtonClick:function(e){this.lxClick({val_bid:"b_waimai_sg_liy13axl_mc",search_log_id:e.search_log_id,index:e.index})},onSortClick:function(){this.setLabelType(z),ie=$.CLICK_SORT,this.search()},onFilterBarSwitchButtonClick:function(e){var t=e.detail.mode;this.mPreferShowMode=t,ie=$.RESET_FILTER,this.search()},onFilterBarConfirm:function(){this.setLabelType(z),ie=$.CONFIRM_FILTER,this.search()},storeFilterBarScrollToTop:function(){var e=this,t=wx.createSelectorQuery();t.select("#sortWrap").boundingClientRect(),t.selectViewport().scrollOffset(),t.exec((function(t){var a=(0,l.default)(t&&t[0]&&t[0].top?t[0].top:0,"rpx");e.setData({storeFilterBarTopOffset:a||e.data.navbarHeightRpx})}))},onDropDownPopConfirm:function(e){var t=e.detail.selectIndex;this.closePopWindow();var a={currentPos:t,isSelected:ee.showDropDownGroupCache.isSelected,isFragmentOpen:!0,needShowDot:!1};this.sentEventToMach("refresh_group_filter_item",a),this.setLabelType(z),ie=$.DROP_DOWN_FILTER_CONFIRM,this.search()},setFilterGroupOpenState:function(e,t,a){if(e){var r={currentPos:t,isSelected:e.isSelected,isFragmentOpen:a,selectedCodeStr:e.selectedCodeStr,needShowDot:!1};this.sentEventToMach("refresh_group_filter_item",r)}},closePopWindow:function(){ee.showDropDownPop=!1;var e=ee.showDropDownGroupCache;ee.updateSelectedCodeStr(e),this.setFilterGroupOpenState(ee.showDropDownGroupCache,ee.lastDropDownPopIndex,ee.showDropDownPop),ee.lastDropDownPopIndex=-1,this.setData({showDropDownPop:!1})},onReportRecommendTitle:function(e){var t=this,a=this.createIntersectionObserver();a.relativeToViewport().observe("#searchRecommendHeader",(function(r){var i=r.intersectionRatio;(void 0===i?0:i)&&(t.lxView({val_bid:"b_waimai_sg_saou2dvu_mv",title:e.string_data.recommend_context,keyword:t.data.keywordValue,search_log_id:e.search_log_id}),a.disconnect())}))},recommendPoiView:function(e,t){var a=this,r=e.length;t.forEach((function(e,t){t>=r&&("wm_search_recommend_header"===e.template_id?a.onReportRecommendTitle(e):"sg_search_no_result_recommend"===e.template_id&&a.onNoResultRecommendPoi(e.string_data,t))}))},onNoResultRecommendPoi:function(e,t){var a=this,r=this.createIntersectionObserver();r.relativeToViewport().observe(".recommend_root_view_".concat(t),(function(t){var i=t.intersectionRatio;(void 0===i?0:i)&&(a.onPoiView({currentTarget:{dataset:{poi:e}}}),r.disconnect())})),e.product_list&&e.product_list.length&&e.product_list.forEach((function(r,i){a.onNoResultRecommendProduct(e,t,r,i)}))},onNoResultRecommendProduct:function(e,t,a,r){var i=this,s=this.createIntersectionObserver();s.relativeToViewport().observe(".recommend_product_".concat(t,"_").concat(r),(function(o){var n=o.intersectionRatio;(void 0===n?0:n)&&(i.onRecommendProductView({currentTarget:{dataset:{poi:e,index:t,spu:a,spuIndex:r}}}),s.disconnect())}))}};(0,n.InitPage)(S(g(le),(0,d.connect)((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.recipient.address;return{locName:t}}),(function(e){return{exitUser:function(t){e((0,p.exit)(t))}}})),I,A,M,x));
},{isPage:true,isComponent:true,currentFile:'package/channel-search/channel-search.js'});require("package/channel-search/channel-search.js");$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'headerImgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./package/channel-search/components/page-header-style/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/components/page-header-style/index.wxml'] = [$gwx1_XC_6, './package/channel-search/components/page-header-style/index.wxml'];else __wxAppCode__['package/channel-search/components/page-header-style/index.wxml'] = $gwx1_XC_6( './package/channel-search/components/page-header-style/index.wxml' );
	;__wxRoute = "package/channel-search/components/page-header-style/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/components/page-header-style/index.js";define("package/channel-search/components/page-header-style/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{styleData:{type:Object,value:{}},aladdinCardId:{type:String,value:""}},observers:{styleData:function(e){this.setData({headerStyle:this.getHeaderStyle(e)})}},data:{headerStyle:"",headerImgUrl:""},lifetimes:{attached:function(){this.init()}},methods:{init:function(){var e=this.getHeaderStyle(this.data.styleData);this.setData({headerImgUrl:this.data.styleData.background_image||"",headerStyle:e})},getHeaderStyle:function(e){var t="",a=e||{},r=a.bg_gradient_startcolor,n=a.bg_gradient_endcolor,i=a.pageHeaderHeight,o=a.scrollOffset,l=this.isColor(r),s=this.isColor(n);return l&&s&&(t+="background:linear-gradient(".concat(r,", ").concat(n,");")),i&&(t+="height: ".concat(i,"px;")),t+="top: ".concat(o||0,"px;")},handlePageScrolling:function(){},bindEvent:function(){var e=getCurrentPages(),t=e[e.length-1];t&&t.onPageScroll&&t.onPageScroll(this.handlePageScrolling.bind(this))},isColor:function(e){return/#?([0-9A-Za-z]{6}|[0-9A-Za-z]{8})/.test(e)}}});
},{isPage:false,isComponent:true,currentFile:'package/channel-search/components/page-header-style/index.js'});require("package/channel-search/components/page-header-style/index.js");$gwx1_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_7 || [];
function gz$gwx1_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'window'])
Z([[2,'!'],[[7],[3,'popWindowOpen']]])
Z([a,[3,'margin-top:'],[[7],[3,'marginWindowTop']],[3,'rpx']])
Z([3,'filterIndex'])
Z([3,'filterItem'])
Z([[6],[[7],[3,'dataSource']],[3,'items']])
Z([3,'filterItem.code'])
Z([3,'onSingleFilterItemClick'])
Z([3,'single-filter-item-container'])
Z([[7],[3,'filterIndex']])
Z([[2,'!'],[[6],[[7],[3,'filterItem']],[3,'bg_url']]])
Z([[6],[[7],[3,'filterItem']],[3,'selected']])
Z([3,'onSingleFilterConfirmButtonClick'])
Z([3,'single-filter-button-confirm-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'dataSource']],[3,'selectedCount']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_7=true;
var x=['./package/channel-search/components/pop-window/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_7_1()
var tWE=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_mz(z,'view',['bindtap',7,'class',1,'data-item-index',2],[],x1E,oZE,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,10,x1E,oZE,gg)){h5E.wxVkey=1
var o6E=_v()
_(h5E,o6E)
if(_oz(z,11,x1E,oZE,gg)){o6E.wxVkey=1
}
o6E.wxXCkey=1
}
h5E.wxXCkey=1
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=2
_2z(z,5,bYE,e,s,gg,eXE,'filterItem','filterIndex','filterItem.code')
var c7E=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,14,e,s,gg)){o8E.wxVkey=1
}
o8E.wxXCkey=1
_(tWE,c7E)
_(r,tWE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/components/pop-window/index.wxml'] = [$gwx1_XC_7, './package/channel-search/components/pop-window/index.wxml'];else __wxAppCode__['package/channel-search/components/pop-window/index.wxml'] = $gwx1_XC_7( './package/channel-search/components/pop-window/index.wxml' );
	;__wxRoute = "package/channel-search/components/pop-window/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/components/pop-window/index.js";define("package/channel-search/components/pop-window/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/store-search-filter-manager.js"),t=require("../../constants.js");t.FILTER_TYPE_SINGLE,t.FILTER_TYPE_MULTI,require("../../../../api/index.js").appChannelFilter;require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{selectIndex:{type:Number,value:0,observer:function(e){this.setData({selectIndex:e})}},topOffset:{type:Number,value:0,observer:function(e){this.setData({marginWindowTop:e+70})}},apiData:{type:Object,value:{items:[]},observer:function(e){e&&this.setData({dataSource:e})}}},data:{navHeight:0,comprehensiveFilterHeight:0,marginWindowTop:0,popWindowOpen:!0,selectedSortItemIndex:0,dataSource:[]},methods:{onSingleFilterItemClick:function(e){var t=e.currentTarget.dataset.itemIndex,a=this.data.dataSource,n=a&&a.items&&a.items[t];a&&n&&(n.selected=!n.selected,a.selectedCount+=n.selected?1:-1,a.items[t]=n,this.setData({dataSource:a}))},closeSingleFilterWindow:function(t){t.currentTarget.dataset.groupIndex;this.setData({popWindowOpen:!1});var a=this.data.dataSource;e.initFilterGroup(a),this.setData({dataSource:a}),this.triggerEvent("closePopWindow")},onSingleFilterCancelButtonClick:function(e){e.currentTarget.dataset.groupIndex;var t=this.data.dataSource;t&&(t.items.forEach((function(e){return e.selected=!1})),t.selectedCount=0,this.setData({dataSource:t}))},onSingleFilterConfirmButtonClick:function(t){t.currentTarget.dataset.groupIndex;var a=this.data,n=a.dataSource,r=a.selectIndex;this.setData({popWindowOpen:!1}),e.syncDropDownGroupSelectedStatus(n,r),this.triggerEvent("onDropDownPopConfirm",{selectIndex:r})}},observers:{},attached:function(){var e=wx.getMenuButtonBoundingClientRect(),t=wx.getSystemInfoSync(),a=t.statusBarHeight,n=t.screenWidth/750,r=(a+e.height+2*(e.top-a))/n,i=750*t.screenHeight/t.screenWidth;this.setData({navHeight:r,comprehensiveFilterHeight:i-r})},ready:function(){var e=this.data.dataSource;e.selectedCount||(e.selectedCount=0)}});
},{isPage:false,isComponent:true,currentFile:'package/channel-search/components/pop-window/index.js'});require("package/channel-search/components/pop-window/index.js");$gwx1_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_8 || [];
function gz$gwx1_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventDefault'])
Z([3,'sort-bar-wrap'])
Z([a,[3,'height: '],[[7],[3,'sortFilterBarHeight']],[3,'rpx']])
Z([3,'container'])
Z([3,'sortFilterBarSg'])
Z([a,[3,'position: '],[[2,'?:'],[[7],[3,'isFixed']],[1,'fixed'],[1,'relative']],[3,';top: '],[[2,'?:'],[[7],[3,'isFixed']],[[7],[3,'navHeight']],[1,0]],[3,'rpx;z-index: '],[[2,'?:'],[[7],[3,'comprehensiveFilterWindowOpen']],[1,99],[1,23]],[3,';']])
Z([3,'sort-filter-bar'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'groupIndex'])
Z([3,'filterGroup'])
Z([[6],[[7],[3,'dataSource']],[3,'filter_list']])
Z(z[8])
Z([3,'onSingleFilterClick'])
Z([3,'filter-bar-single-filter-entrance-container'])
Z([[7],[3,'groupIndex']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'filterGroup']],[3,'selectedCount']]],[[2,'<='],[[6],[[7],[3,'filterGroup']],[3,'selectedCount']],[1,0]]])
Z([[2,'&&'],[[7],[3,'filterGroup']],[[2,'>'],[[6],[[7],[3,'filterGroup']],[3,'selectedCount']],[1,0]]])
Z([[6],[[7],[3,'dataSource']],[3,'showMode']])
Z([3,'onSwitchButtonClick'])
Z([[6],[[7],[3,'dataSource']],[3,'switch_button']])
Z([[2,'==='],[[6],[[7],[3,'dataSource']],[3,'switch_button']],[1,100]])
Z([[2,'==='],[[6],[[7],[3,'dataSource']],[3,'switch_button']],[1,200]])
Z([3,'onComprehensiveFilterClick'])
Z([3,'filter-bar-comprehensive-filter-entrance-container'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'dataSourceComprehensiveFilter']]],[[2,'!'],[[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'selectedCount']]]],[[2,'<='],[[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'selectedCount']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'dataSourceComprehensiveFilter']],[[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'selectedCount']]],[[2,'>'],[[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'selectedCount']],[1,0]]])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'filterGroup.group_title'])
Z([3,'mix-sort-card'])
Z([[2,'!=='],[[7],[3,'groupIndex']],[[7],[3,'focusdSingleFilterIndex']]])
Z([a,[3,'top: '],[[2,'?:'],[[7],[3,'isFixed']],[[2,'+'],[[7],[3,'sortFilterBarHeight']],[[7],[3,'navHeight']]],[[2,'+'],[[7],[3,'modalTop']],[[7],[3,'sortFilterBarHeight']]]],[3,'rpx;']])
Z([3,'single-filter-group'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'filterGroup']],[3,'items']]],[[2,'==='],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,0]]])
Z([[2,'==='],[[6],[[7],[3,'filterGroup']],[3,'group_title']],[1,'价格']])
Z([3,'filterIndex'])
Z([3,'filterItem'])
Z([[6],[[7],[3,'filterGroup']],[3,'items']])
Z([3,'filterItem.code'])
Z([3,'onSingleFilterItemClick'])
Z([3,'single-filter-item-container'])
Z(z[14])
Z([[7],[3,'filterIndex']])
Z([a,[3,'background: '],[[2,'?:'],[[6],[[7],[3,'filterItem']],[3,'selected']],[1,'#FFF9DB'],[1,'#f5f5f6']]])
Z([[6],[[7],[3,'filterItem']],[3,'bg_url']])
Z([[2,'!'],[[6],[[7],[3,'filterItem']],[3,'bg_url']]])
Z([[6],[[7],[3,'filterItem']],[3,'icon']])
Z([[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,4]],[1,1]])
Z(z[48])
Z(z[48])
Z([[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,4]],[1,2]])
Z(z[51])
Z([[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,4]],[1,3]])
Z([3,'onSingleFilterConfirmButtonClick'])
Z([3,'single-filter-button-confirm-wrapper'])
Z(z[14])
Z([[2,'>'],[[6],[[7],[3,'filterGroup']],[3,'selectedCount']],[1,0]])
Z([3,'comprehensive-filter-container'])
Z([[2,'==='],[[7],[3,'comprehensiveState']],[1,1]])
Z([[2,'==='],[[7],[3,'comprehensiveState']],[1,2]])
Z([[2,'==='],[[7],[3,'comprehensiveState']],[1,3]])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'activity_filter_list']])
Z(z[29])
Z([3,'comprehensive-filter-group'])
Z([3,'onComprehensiveCollapseIconClick'])
Z([3,'comprehensive-filter-group-title-container'])
Z(z[14])
Z([[2,'>'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,6]])
Z([3,'comprehensive-filter-item-container'])
Z([3,'itemIndex'])
Z(z[37])
Z(z[38])
Z(z[39])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'filterGroup']],[3,'collapse']]],[[2,'<'],[[7],[3,'itemIndex']],[1,6]]])
Z([3,'onComprehensiveFilterItemClick'])
Z([3,'comprehensive-filter-item'])
Z(z[14])
Z([[7],[3,'itemIndex']])
Z([a,[3,'background:'],z[44][2]])
Z(z[45])
Z(z[46])
Z(z[47])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'filterGroup']],[3,'collapse']]],[[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,3]],[1,1]]])
Z(z[85])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'filterGroup']],[3,'collapse']]],[[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterGroup']],[3,'items']],[3,'length']],[1,3]],[1,2]]])
Z([3,'onComprehensiveFilterConfirmButtonClick'])
Z([3,'comprehensive-filter-button-confirm-container'])
Z([[2,'>'],[[6],[[7],[3,'dataSourceComprehensiveFilter']],[3,'selectedCount']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_8=true;
var x=['./package/channel-search/components/sort-filter-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_8_1()
var a0E=_mz(z,'view',['catch:touchmove',0,'class',1,'style',1],[],e,s,gg)
var tAF=_mz(z,'view',['class',3,'id',1,'style',2],[],e,s,gg)
var eBF=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var oDF=_v()
_(eBF,oDF)
var xEF=function(fGF,oFF,cHF,gg){
var oJF=_mz(z,'view',['bindtap',12,'class',1,'data-index',2],[],fGF,oFF,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,15,fGF,oFF,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,16,fGF,oFF,gg)){oLF.wxVkey=1
}
cKF.wxXCkey=1
oLF.wxXCkey=1
_(cHF,oJF)
return cHF
}
oDF.wxXCkey=2
_2z(z,10,xEF,e,s,gg,oDF,'filterGroup','groupIndex','groupIndex')
var bCF=_v()
_(eBF,bCF)
if(_oz(z,17,e,s,gg)){bCF.wxVkey=1
var lMF=_mz(z,'view',['bindtap',18,'data-mode',1],[],e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,20,e,s,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(lMF,tOF)
if(_oz(z,21,e,s,gg)){tOF.wxVkey=1
}
aNF.wxXCkey=1
tOF.wxXCkey=1
_(bCF,lMF)
}
var ePF=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,24,e,s,gg)){bQF.wxVkey=1
}
var oRF=_v()
_(ePF,oRF)
if(_oz(z,25,e,s,gg)){oRF.wxVkey=1
}
bQF.wxXCkey=1
oRF.wxXCkey=1
_(eBF,ePF)
bCF.wxXCkey=1
_(tAF,eBF)
var xSF=_v()
_(tAF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_mz(z,'view',['class',30,'hidden',1,'style',2],[],cVF,fUF,gg)
var oZF=_n('view')
_rz(z,oZF,'class',33,cVF,fUF,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,34,cVF,fUF,gg)){l1F.wxVkey=1
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,35,cVF,fUF,gg)){a2F.wxVkey=1
}
var f9F=_v()
_(oZF,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_mz(z,'view',['bindtap',40,'class',1,'data-group-index',2,'data-item-index',3,'style',4],[],oBG,hAG,gg)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,45,oBG,hAG,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(lEG,tGG)
if(_oz(z,46,oBG,hAG,gg)){tGG.wxVkey=1
var eHG=_v()
_(tGG,eHG)
if(_oz(z,47,oBG,hAG,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
}
aFG.wxXCkey=1
tGG.wxXCkey=1
_(cCG,lEG)
return cCG
}
f9F.wxXCkey=2
_2z(z,38,c0F,cVF,fUF,gg,f9F,'filterItem','filterIndex','filterItem.code')
var t3F=_v()
_(oZF,t3F)
if(_oz(z,48,cVF,fUF,gg)){t3F.wxVkey=1
}
var e4F=_v()
_(oZF,e4F)
if(_oz(z,49,cVF,fUF,gg)){e4F.wxVkey=1
}
var b5F=_v()
_(oZF,b5F)
if(_oz(z,50,cVF,fUF,gg)){b5F.wxVkey=1
}
var o6F=_v()
_(oZF,o6F)
if(_oz(z,51,cVF,fUF,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(oZF,x7F)
if(_oz(z,52,cVF,fUF,gg)){x7F.wxVkey=1
}
var o8F=_v()
_(oZF,o8F)
if(_oz(z,53,cVF,fUF,gg)){o8F.wxVkey=1
}
l1F.wxXCkey=1
a2F.wxXCkey=1
t3F.wxXCkey=1
e4F.wxXCkey=1
b5F.wxXCkey=1
o6F.wxXCkey=1
x7F.wxXCkey=1
o8F.wxXCkey=1
_(cYF,oZF)
var bIG=_mz(z,'view',['bindtap',54,'class',1,'data-group-index',2],[],cVF,fUF,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,57,cVF,fUF,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
_(cYF,bIG)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=2
_2z(z,28,oTF,e,s,gg,xSF,'filterGroup','groupIndex','filterGroup.group_title')
var xKG=_n('view')
_rz(z,xKG,'class',58,e,s,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,59,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(xKG,fMG)
if(_oz(z,60,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
if(_oz(z,61,e,s,gg)){cNG.wxVkey=1
var hOG=_v()
_(cNG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_n('view')
_rz(z,tUG,'class',66,oRG,cQG,gg)
var eVG=_mz(z,'view',['bindtap',67,'class',1,'data-group-index',2],[],oRG,cQG,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,70,oRG,cQG,gg)){bWG.wxVkey=1
}
bWG.wxXCkey=1
_(tUG,eVG)
var oXG=_n('view')
_rz(z,oXG,'class',71,oRG,cQG,gg)
var c2G=_v()
_(oXG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_v()
_(o6G,a8G)
if(_oz(z,76,c5G,o4G,gg)){a8G.wxVkey=1
var t9G=_mz(z,'view',['bindtap',77,'class',1,'data-group-index',2,'data-item-index',3,'style',4],[],c5G,o4G,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,82,c5G,o4G,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,83,c5G,o4G,gg)){bAH.wxVkey=1
var oBH=_v()
_(bAH,oBH)
if(_oz(z,84,c5G,o4G,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
_(a8G,t9G)
}
a8G.wxXCkey=1
return o6G
}
c2G.wxXCkey=2
_2z(z,74,h3G,oRG,cQG,gg,c2G,'filterItem','itemIndex','filterItem.code')
var xYG=_v()
_(oXG,xYG)
if(_oz(z,85,oRG,cQG,gg)){xYG.wxVkey=1
}
var oZG=_v()
_(oXG,oZG)
if(_oz(z,86,oRG,cQG,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(oXG,f1G)
if(_oz(z,87,oRG,cQG,gg)){f1G.wxVkey=1
}
xYG.wxXCkey=1
oZG.wxXCkey=1
f1G.wxXCkey=1
_(tUG,oXG)
_(lSG,tUG)
return lSG
}
hOG.wxXCkey=2
_2z(z,64,oPG,e,s,gg,hOG,'filterGroup','groupIndex','filterGroup.group_title')
}
var xCH=_mz(z,'view',['bindtap',88,'class',1],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,90,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
_(xKG,xCH)
oLG.wxXCkey=1
fMG.wxXCkey=1
cNG.wxXCkey=1
_(tAF,xKG)
_(a0E,tAF)
_(r,a0E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/components/sort-filter-bar/index.wxml'] = [$gwx1_XC_8, './package/channel-search/components/sort-filter-bar/index.wxml'];else __wxAppCode__['package/channel-search/components/sort-filter-bar/index.wxml'] = $gwx1_XC_8( './package/channel-search/components/sort-filter-bar/index.wxml' );
	;__wxRoute = "package/channel-search/components/sort-filter-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/components/sort-filter-bar/index.js";define("package/channel-search/components/sort-filter-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../../utils/business/errorInfoReport.js")),o=require("../../../../utils/store-search-filter-manager.js"),s=require("../../../../utils/store-search-statistics-util.js"),n=require("../../js/search-param.js"),c=require("../../constants.js"),l=c.FILTER_TYPE_SINGLE,d=c.SEARCH_INTENT_POI,u=c.SEARCH_INTENT_SPU,h=require("../../../../api/index.js").appChannelFilter,_=require("../../log.js")({});require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{loadingSearch:{type:Boolean,value:!1,observer:function(e){if(e){var t=this.data.dataSourceComprehensiveFilter;t&&t.activity_filter_list&&(t.selectedCount=0),this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1,dataSourceComprehensiveFilter:t})}else this.updateComprehensiveFilter(),this.updateSort()}},apiData:{type:Object,value:{sort_list:[],filter_list:[],switch_button:0},observer:function(e){e&&this.setData({dataSource:e})}},isFixed:{type:Boolean,value:!0},sortFilterBarHeight:{type:Number,value:70},modalTop:{type:Number,value:0},navHeight:{type:Number,value:0}},data:{comprehensiveFilterHeight:0,sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1,selectedSortItemIndex:0,dataSource:{},dataSourceComprehensiveFilter:{},comprehensiveState:0,minPrice:"",maxPrice:""},methods:{preventDefault:function(){return!1},onSortBarClick:function(){this.triggerEvent("storeFilterBarScrollToTop");var e=this.data.sortWindowOpen;this.setData({sortWindowOpen:!e,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1}),_.lxClick({val_bid:"b_FLgH0",search_log_id:this.data.dataSource.search_log_id,type:"排序",show_type:1}),_.lxView({val_bid:"b_waimai_sg_pmz43729_mv",search_log_id:this.data.dataSource.search_log_id,type:"排序",recommend_word:-999})},onSingleFilterClick:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("storeFilterBarScrollToTop");var i=this.data,r=i.focusdSingleFilterIndex,a=i.dataSource,s=a&&a.filter_list&&a.filter_list[t],n=s&&s.group_title||"",c="",l="";"价格"===n&&(c=o.getSelfPriceValue("min"),l=o.getSelfPriceValue("max")),this.setData({minPrice:c,maxPrice:l,sortWindowOpen:!1,focusdSingleFilterIndex:t===r?-1:t,comprehensiveFilterWindowOpen:!1}),_.lxClick({val_bid:"b_FLgH0",search_log_id:a.search_log_id,type:n,show_type:0}),_.lxView({val_bid:"b_waimai_sg_pmz43729_mv",search_log_id:a.search_log_id,type:n,recommend_word:-999,filter_code:o.getSelectedCodesFromFilterGroup(n)})},onComprehensiveFilterClick:function(){this.triggerEvent("storeFilterBarScrollToTop"),this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!0,comprehensiveState:0}),_.lxClick({val_bid:"b_FLgH0",search_log_id:this.data.dataSource.search_log_id,type:"筛选",show_type:0}),_.lxView({val_bid:"b_waimai_sg_pmz43729_mv",search_log_id:this.data.dataSource.search_log_id,type:"筛选",recommend_word:-999,filter_code:o.getSelectedCodesFromComprehensiveFilter()});var e=o.cacheComprehensiveFilter;if(e&&e.activity_filter_list)return o.initComprehensiveFilter(e),void this.setData({dataSourceComprehensiveFilter:e,comprehensiveState:3});this.reuqestComprehensiveFiter()},reuqestComprehensiveFiter:function(){var e=this;return r(i().mark((function t(){var r;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({comprehensiveState:1}),t.prev=1,t.next=4,h({show_mode:n.searchMode,keyword:n.keyword,entrance_id:n.entranceId,category_type:n.categoryType,sub_category_type:n.subCategoryType});case 4:if(r=t.sent,a.default.raptorSetMetric("SG-ChannelSearch-AppChannelFilter-Api-Success",1),r&&r.activity_filter_list&&r.activity_filter_list.length){t.next=9;break}return e.setData({comprehensiveState:2}),t.abrupt("return");case 9:o.cacheComprehensiveFilter=r,o.initComprehensiveFilter(r),e.setData({dataSourceComprehensiveFilter:r,comprehensiveState:3},(function(){a.default.raptorSetMetric("SG-ChannelSearch-AppChannelFilter-Rendered-Success",1)})),t.next=18;break;case 14:t.prev=14,t.t0=t.catch(1),e.setData({comprehensiveState:2}),t.t0&&t.t0.code?a.default.raptorSetMetric("SG-ChannelSearch-AppChannelFilter-Api-Fail",1,{code:t.t0.code,message:t.t0.message}):a.default.reportErrorInfo("sg-channelSearch-appChannelFilter-api-error",t.t0);case 18:case"end":return t.stop()}}),t,null,[[1,14]])})))()},onComprehensiveFilterReloadClick:function(){this.reuqestComprehensiveFiter()},onSortClick:function(e){var t=e.currentTarget.dataset,i=t.sortIndex,r=t.sortCode;o.sortCode=r,s.updateCommonParamsSortFilter(),this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1,selectedSortItemIndex:i}),this.triggerEvent("onSortClick"),_.lxClick({val_bid:"b_waimai_sg_xox2yans_mc",type:"排序",rank_type:r,search_log_id:this.data.dataSource.search_log_id})},closeSortWindow:function(){this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1})},onSingleFilterItemClick:function(e){var i=e.currentTarget.dataset,r=i.groupIndex,a=i.itemIndex,o=this.data.dataSource,s=o&&o.filter_list&&o.filter_list[r],n=s&&s.items&&s.items[a];if(s&&n){if(s.support_multi_choice===l){var c=n.selected;s.items.forEach((function(e){e.selected=!1})),n.selected=!c,s.selectedCount=n.selected?1:0}else n.selected=!n.selected,s.selectedCount+=n.selected?1:-1;s.items[a]=n;var d="",u="";if("价格"===s.group_title&&n.selected){var h=n.code.replace("product_PRICE_price_","").split("-");d=h[0]||0,u=h.length>1?h[1]:d}"价格"===s.group_title&&(this.isPriceInput=!1),this.setData(t(t(t({},"dataSource.filter_list[".concat(r,"]"),s),"minPrice",d),"maxPrice",u))}},closeSingleFilterWindow:function(e){var i=e.currentTarget.dataset.groupIndex;this.setData({minPrice:"",maxPrice:"",sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1});var r=this.data.dataSource.filter_list[i];o.initFilterGroup(r),this.setData(t({},"dataSource.filter_list[".concat(i,"]"),r))},onSingleFilterCancelButtonClick:function(e){var i=e.currentTarget.dataset.groupIndex,r=this.data.dataSource,a=r.filter_list[i];if(a&&a.items){var s={val_bid:"b_waimai_sg_pbsywapj_mc",search_log_id:r.search_log_id,type:a.group_title,recommend_word:-999,choice_type:0,filter_code:o.getSelectedCodesFromFilterGroup(a)};"价格"===a.group_title&&(s.slidedone=this.isPriceInput?1:0,this.isPriceInput=!1),_.lxClick(s),a.items.forEach((function(e){e.selected=!1})),a.selectedCount=0,this.setData(t({minPrice:"",maxPrice:""},"dataSource.filter_list[".concat(i,"]"),a))}},onSingleFilterConfirmButtonClick:function(e){var t=e.currentTarget.dataset.groupIndex,i=this.data,r=i.dataSource,a=i.minPrice,n=i.maxPrice,c=r.filter_list[t];this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1}),o.syncFilterGroupSelectedStatus(c),"价格"===c.group_title&&o.saveSelfPriceValue(a,n,c),s.updateCommonParamsSortFilter();var l={val_bid:"b_waimai_sg_pbsywapj_mc",search_log_id:r.search_log_id,type:c.group_title,recommend_word:-999,choice_type:1,filter_code:o.getSelectedCodesFromFilterGroup(c)};"价格"===c.group_title&&(l.slidedone=this.isPriceInput?1:0),_.lxClick(l),this.triggerEvent("onFilterBarConfirm")},onComprehensiveFilterItemClick:function(e){var t=e.currentTarget.dataset,i=t.groupIndex,r=t.itemIndex,a=this.data.dataSourceComprehensiveFilter,o=a&&a.activity_filter_list&&a.activity_filter_list[i],s=o&&o.items&&o.items[r];if(o&&s){var n="",c=o.selectedCount;if(o.support_multi_choice===l){var d=s.selected;o.items.forEach((function(e){e.selected=!1})),s.selected=!d,o.selectedCount=s.selected?1:0,n=s.selected?s.name:""}else s.selected=!s.selected,o.selectedCount+=s.selected?1:-1,o.items.forEach((function(e){n+=e.selected?"".concat(e.name,","):""})),n=n.length>0?n.substring(0,n.length-1):"";o.selectDesc=n,o.items[r]=s,a.selectedCount+=o.selectedCount-c,a.activity_filter_list[i]=o,this.setData({dataSourceComprehensiveFilter:a})}},onComprehensiveCollapseIconClick:function(e){var i=e.currentTarget.dataset.groupIndex,r=this.data.dataSourceComprehensiveFilter;if(r&&r.activity_filter_list&&r.activity_filter_list.length){var a=r.activity_filter_list[i],o=a&&a.items&&a.items.length;!o||o<=6||(a.collapse=!a.collapse,this.setData(t({},"dataSourceComprehensiveFilter.activity_filter_list[".concat(i,"]"),a)))}},closeComprehensiveFilterWindow:function(){this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1});var e=this.data.dataSourceComprehensiveFilter;o.initComprehensiveFilter(e),this.setData({dataSourceComprehensiveFilter:e})},onComprehensiveFilterCancelButtonClick:function(){var e=this.data.dataSourceComprehensiveFilter;e&&e.activity_filter_list&&e.activity_filter_list.length&&(_.lxClick({val_bid:"b_waimai_sg_pbsywapj_mc",search_log_id:this.data.dataSource.search_log_id,type:"筛选",recommend_word:-999,choice_type:0,filter_code:o.getSelectedCodesFromComprehensiveFilter(e.activity_filter_list)}),e.activity_filter_list.forEach((function(e){e&&e.items&&(e.selectedCount=0,e.selectDesc="",e.items.forEach((function(e){e.selected=!1})))})),e.selectedCount=0,this.setData({dataSourceComprehensiveFilter:e}))},onComprehensiveFilterConfirmButtonClick:function(){this.setData({sortWindowOpen:!1,focusdSingleFilterIndex:-1,comprehensiveFilterWindowOpen:!1});var e=this.data.dataSourceComprehensiveFilter;e&&e.activity_filter_list&&(e.activity_filter_list.forEach((function(e){return o.syncFilterGroupSelectedStatus(e)})),s.updateCommonParamsSortFilter(),_.lxClick({val_bid:"b_waimai_sg_pbsywapj_mc",search_log_id:this.data.dataSource.search_log_id,type:"筛选",recommend_word:-999,choice_type:1,filter_code:o.getSelectedCodesFromComprehensiveFilter(e.activity_filter_list)}),this.triggerEvent("onFilterBarConfirm"))},onSwitchButtonClick:function(e){var t=e.currentTarget.dataset.mode;this.triggerEvent("onFilterBarSwitchButtonClick",{mode:t});var i=this.data.dataSource;i&&_.lxClick({val_bid:"b_waimai_7d43r4wm_mc",choice_type:i.switch_button,search_log_id:i.search_log_id})},calcUiHeight:function(){var e=wx.getMenuButtonBoundingClientRect(),t=wx.getSystemInfoSync(),i=t.statusBarHeight,r=t.screenWidth/750,a=i+e.height+2*(e.top-i),o=750*t.screenHeight/t.screenWidth;this.setData({comprehensiveFilterHeight:o-a/r})},reportLx:function(){var e=this.data.dataSource;e&&!e.exposed&&(e.exposed=!0,e.sort_list&&e.sort_list.length&&_.lxView({val_bid:"b_KnLVX",search_log_id:e.search_log_id,type:"排序",show_type:1}),e.filter_list&&e.filter_list.length&&e.filter_list.forEach((function(t){t&&_.lxView({val_bid:"b_KnLVX",search_log_id:e.search_log_id,type:t.group_title,show_type:0})})),_.lxView({val_bid:"b_KnLVX",search_log_id:e.search_log_id,type:"筛选",show_type:0}),e.switch_button!==d&&e.switch_button!==u||_.lxView({val_bid:"b_waimai_7d43r4wm_mv",choice_type:e.switch_button,search_log_id:e.search_log_id}))},updateSort:function(){var e=this.data.dataSource,t=0;e&&e.sort_list&&e.sort_list.forEach((function(e,i){e&&e.code===o.sortCode&&(t=i)})),this.setData({selectedSortItemIndex:t})},updateComprehensiveFilter:function(){var e=o.cacheComprehensiveFilter;e&&(o.initComprehensiveFilter(e),this.setData({dataSourceComprehensiveFilter:e}))},bindPriceMinChange:function(e){var i=e.detail.value,r=e.currentTarget.dataset.groupIndex,a=this.data.maxPrice,o=i;o=o.replace(/\D/g,""),this.setData(t({minPrice:o},"dataSource.filter_list[".concat(r,"]"),this.buildPriceCode(o,a,r)))},bindPriceMaxChange:function(e){var i=e.detail.value,r=e.currentTarget.dataset.groupIndex,a=this.data.minPrice,o=i;o=o.replace(/\D/g,""),this.setData(t({maxPrice:o},"dataSource.filter_list[".concat(r,"]"),this.buildPriceCode(a,o,r)))},bindPriceBlur:function(e){var i=e.currentTarget.dataset.groupIndex,r=this.data.maxPrice,a=this.data.minPrice;""!==r&&""!==a&&a>r&&(r=a,a=this.data.maxPrice,this.setData(t({minPrice:a,maxPrice:r},"dataSource.filter_list[".concat(i,"]"),this.buildPriceCode(a,r,i))),this.isPriceInput=!0)},buildPriceCode:function(e,t,i){var r=this.data.dataSource,a=r&&r.filter_list&&r.filter_list[i];if(a&&a.items){var o=!1;a.items=a.items.map((function(i){return i.code==="product_PRICE_price_".concat(e,"-").concat(t)&&(i.selected=!0,o=!0),i})),a.support_multi_choice===l?a.selectedCount=o?1:0:a.selectedCount+=o?1:-1}return a}},observers:{},attached:function(){this.calcUiHeight(),this.reportLx()},ready:function(){this.isPriceInput=!1;var e=this.data.dataSource,t=0;e&&e.sort_list&&e.sort_list.forEach((function(e,i){e&&e.code===o.sortCode&&(t=i)})),this.setData({selectedSortItemIndex:t})}});
},{isPage:false,isComponent:true,currentFile:'package/channel-search/components/sort-filter-bar/index.js'});require("package/channel-search/components/sort-filter-bar/index.js");$gwx1_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_9 || [];
function gz$gwx1_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_9=true;
var x=['./package/channel-search/components/view-more-login-bar/view-more-login-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/components/view-more-login-bar/view-more-login-bar.wxml'] = [$gwx1_XC_9, './package/channel-search/components/view-more-login-bar/view-more-login-bar.wxml'];else __wxAppCode__['package/channel-search/components/view-more-login-bar/view-more-login-bar.wxml'] = $gwx1_XC_9( './package/channel-search/components/view-more-login-bar/view-more-login-bar.wxml' );
	;__wxRoute = "package/channel-search/components/view-more-login-bar/view-more-login-bar";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/components/view-more-login-bar/view-more-login-bar.js";define("package/channel-search/components/view-more-login-bar/view-more-login-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../adapter/index.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{text:{type:String,value:""}},methods:{clickLoginBar:function(){var n=this;(0,e.Login)().then((function(){n.triggerEvent("onLoginSuccess")})).catch((function(){}))}}});
},{isPage:false,isComponent:true,currentFile:'package/channel-search/components/view-more-login-bar/view-more-login-bar.js'});require("package/channel-search/components/view-more-login-bar/view-more-login-bar.js");$gwx1_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_10 || [];
function gz$gwx1_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ifCouponModalShouldShow']])
Z([3,'preventTouchMove'])
Z([a,[3,'coupon-view '],[[2,'?:'],[[7],[3,'isIpx']],[1,'coupon-view-ipx'],[1,'']]])
Z([[7],[3,'poi_coupon_big']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[3,'coupon-big-item flexCenter '],[1,'special'],[3,' '],[[6],[[6],[[7],[3,'waitCouponStatus']],[[6],[[7],[3,'item']],[3,'coupon_status']]],[3,'className']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_show_type']],[1,17]],[1,'purchased'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'mutex_type']],[1,3]])
Z([3,'item-center coupon-item-one'])
Z([[6],[[7],[3,'item']],[3,'useRule']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'coupon_type_label']],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_show_type']],[1,17]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_10=true;
var x=['./package/get-coupons-details-popup/get-coupons-details-popup.wxml','../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_10_1()
var hGH=_n('view')
var oHH=e_[x[0]].j
var cIH=_v()
_(hGH,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_n('view')
_rz(z,xQH,'class',5,eNH,tMH,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,6,eNH,tMH,gg)){oRH.wxVkey=1
}
var fSH=_n('view')
_rz(z,fSH,'class',7,eNH,tMH,gg)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,8,eNH,tMH,gg)){cTH.wxVkey=1
}
var hUH=_v()
_(fSH,hUH)
if(_oz(z,9,eNH,tMH,gg)){hUH.wxVkey=1
}
cTH.wxXCkey=1
hUH.wxXCkey=1
_(xQH,fSH)
oRH.wxXCkey=1
_(bOH,xQH)
return bOH
}
lKH.wxXCkey=2
_2z(z,3,aLH,e,s,gg,lKH,'item','index','{{item.id}}')
_(cIH,oJH)
}
_ic(x[1],e_,x[0],e,s,hGH,gg);
cIH.wxXCkey=1
oHH.pop()
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/get-coupons-details-popup/get-coupons-details-popup.wxml'] = [$gwx1_XC_10, './package/get-coupons-details-popup/get-coupons-details-popup.wxml'];else __wxAppCode__['package/get-coupons-details-popup/get-coupons-details-popup.wxml'] = $gwx1_XC_10( './package/get-coupons-details-popup/get-coupons-details-popup.wxml' );
	;__wxRoute = "package/get-coupons-details-popup/get-coupons-details-popup";__wxRouteBegin = true;__wxAppCurrentFile__="package/get-coupons-details-popup/get-coupons-details-popup.js";define("package/get-coupons-details-popup/get-coupons-details-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../adapter/index.js"),a=require("../../actions/poi.js"),u=o(require("../../utils/business/errorInfoReport.js")),s=o(require("../../api/current-limiting-utils.js")),p=o(require("../../utils/get-poi-id.js")),r=require("../../api/index.js").getThisCoupon,c=require("../../api/analytics.js").event,_=require("../../utils/ipx.js"),d=n.wxAPI.navigateTo,l={properties:{show:{type:Boolean,value:!1,observer:function(o){o&&this.toggleCouponLayer()}},needUpdate:{type:Boolean,value:!1,observer:function(o){o&&this.handlePoiCoupon()}},updateId:{type:Number,value:0,observer:function(o,e){o!==e&&this.handlePoiCoupon()}},isDetail:{type:Boolean,value:!1}},data:{isIpx:_(),poiID:"",poi_id_str:"",poi_coupon_big:null,couponAnimation:"",ifCouponModalShouldShow:!1,toast:{show:!1,message:"",className:"",duration:3e3},waitCouponStatus:{0:{name:"领取",className:"get"},1:{name:"已领取",className:"got"},4:{name:"已抢光",className:"no"}}},created:function(){this.pageName="restaurant",this.getThisCoupon=r},methods:{preventTouchMove:function(){},toggleCouponLayer:function(){var o,e=this,t=this;"closeCouponAnimationClass"===this.data.couponAnimation?(this.triggerEvent("onCouponCompleteBtn"),o="openCouponAnimationClass",this.setData({couponAnimation:o},(function(){setTimeout((function(){t.setData({ifCouponModalShouldShow:!e.data.ifCouponModalShouldShow}),e.triggerEvent("closeCouponLayer")}),200)}))):(o="closeCouponAnimationClass",this.setData({ifCouponModalShouldShow:!this.data.ifCouponModalShouldShow,couponAnimation:o}),this.data.poi_coupon_big&&this.data.poi_coupon_big.forEach((function(o,t){e.triggerEvent("onCouponDetailsShow",{index:t,is_new:o.is_limit_new_user,status:o.coupon_status,coupon_id:o.coupon_id,coupon_source:o.coupon_type});var i=(0,p.default)(e.data.poiID,e.data.poi_id_str);c({event_type:"view",val_bid:"b_ukg53127",val_lab:{index:t,poi_id:i,custom:{is_new:o.is_limit_new_user,coupon_id:o.coupon_id}}})})))},handlePoiCoupon:function(){var o=this;try{var e=(0,n.getStore)().getState().poi,t=e.id,i=(e.data||{poi_info:{}}).poi_info,a=i.poi_coupon,u=i.poi_id_str,s=t;a&&a.coupon_list&&a.coupon_list.length>0?this.setData({poiID:s,poi_id_str:u,poi_coupon_big:a.coupon_list}):this.setData({poiID:s,poi_id_str:u,ifCouponModalShouldShow:!1}),setTimeout((function(){o.triggerEvent("updateComplete")}),0)}catch(o){console.error(o)}},isGetingCoupon:!1,getCoupon:function(o){var r=this;return i(e().mark((function i(){var _,l,g,h,m,f,v,C,b,w,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(_=o.currentTarget.dataset,l=_.item,g=_.index,!r.isGetingCoupon){e.next=3;break}return e.abrupt("return");case 3:if(r.isGetingCoupon=!0,h=(0,p.default)(r.data.poiID,r.data.poi_id_str),c({event_type:"click",val_bid:"b_67yvq2mj",val_lab:{poi_id:h,custom:{is_new:l.is_limit_new_user,coupon_id:l.coupon_id}}}),r.triggerEvent("onClickGetCoupon",{is_new:l.is_limit_new_user,status:l.coupon_status,coupon_id:l.coupon_id,coupon_source:l.coupon_type,index:g}),e.prev=7,m=(0,n.getStore)().getState(),m.user.token){e.next=13;break}return r.triggerEvent("navigateToLogin",{afterLoginAction:""}),r.isGetingCoupon=!1,e.abrupt("return");case 13:if(l.coupon_status){e.next=25;break}return f={wm_poi_id:r.data.poiID,poi_id_str:r.data.poi_id_str,coupon_pool_id:l.coupon_pool_id,activity_id:l.activity_id,coupon_id:l.coupon_id,scene_code:"inner_wxapp",sub_scene_code:"inner_wxapp_02"},e.next=17,r.getThisCoupon(f);case 17:v=e.sent,r.isGetingCoupon=!1,C=t(t({},v),{},{index:g}),(0,n.getStore)().dispatch((0,a.getCoupon)({data:C})),r.handlePoiCoupon(),r.triggerEvent("gotCoupon",{coupon_id:f.coupon_id,coupon_status:v.coupon_status}),e.next=26;break;case 25:4==~~l.coupon_status||20064!=~~l.coupon_type&&117!=~~l.coupon_type&&122!=~~l.coupon_type&&124!=~~l.coupon_type&&127!=~~l.coupon_type&&20021!=~~l.coupon_type&&20020!=~~l.coupon_type||(r.isGetingCoupon=!1,b="/sub-inner/coupon-fit-commodity/coupon-fit-commodity?"+"poiId=".concat(r.data.poiID,"&")+"poi_id_str=".concat(r.data.poi_id_str||"","&")+"selectedTagId=".concat(l.activity_id,"&")+"showTopBar=false",d({url:b}));case 26:e.next=35;break;case 28:e.prev=28,e.t0=e.catch(7),w=e.t0.code,y=e.t0.message,r.isGetingCoupon=!1,r.setData({"toast.show":!0,"toast.message":(0,s.default)(Number(w),y||"领取失败，请稍后再试")}),!w&&u.default.reportErrorInfo("get-coupon-fail",y);case 35:case"end":return e.stop()}}),i,null,[[7,28]])})))()},onToastHide:function(){this.setData({"toast.show":!1})}}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(l);
},{isPage:false,isComponent:true,currentFile:'package/get-coupons-details-popup/get-coupons-details-popup.js'});require("package/get-coupons-details-popup/get-coupons-details-popup.js");$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'container'])
Z([a,[3,'margin-top:'],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,''],[1,'15rpx;']]])
Z([[7],[3,'tagIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./package/goods-details-dynamic/activities-item/activities-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var cWH=_mz(z,'view',['catchtap',0,'class',1,'style',1],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,3,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/activities-item/activities-item.wxml'] = [$gwx1_XC_11, './package/goods-details-dynamic/activities-item/activities-item.wxml'];else __wxAppCode__['package/goods-details-dynamic/activities-item/activities-item.wxml'] = $gwx1_XC_11( './package/goods-details-dynamic/activities-item/activities-item.wxml' );
	;__wxRoute = "package/goods-details-dynamic/activities-item/activities-item";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/activities-item/activities-item.js";define("package/goods-details-dynamic/activities-item/activities-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../adapter/index.js").wxAPI.navigateTo,i=require("../../../api/analytics.js").event;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{index:{type:Number,value:0},tagIcon:{type:String,value:""},desc:{type:String,value:""},schemeUrl:{type:String,value:""},actType:{type:String,value:""},reportData:{type:Object,value:{poi_id:"",spu_id:"",sku_id:"",activity_id:""}}},data:{},attached:function(){this.__logActivities("view","b_cyjf3xzl")},methods:{onClick:function(){this.__logActivities("click","b_40vn9ywn"),this.data.schemeUrl&&t({url:this.data.schemeUrl})},__logActivities:function(t,e){var a=this.data.reportData,c=a.poi_id,s=a.spu_id,p=a.activity_id;i({event_type:t,val_bid:e,val_lab:{poi_id:c,spu_id:s,custom:{activity_id:p,act_type:this.data.actType}}})}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/activities-item/activities-item.js'});require("package/goods-details-dynamic/activities-item/activities-item.js");$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./package/goods-details-dynamic/bottom-modal/bottom-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/bottom-modal/bottom-modal.wxml'] = [$gwx1_XC_12, './package/goods-details-dynamic/bottom-modal/bottom-modal.wxml'];else __wxAppCode__['package/goods-details-dynamic/bottom-modal/bottom-modal.wxml'] = $gwx1_XC_12( './package/goods-details-dynamic/bottom-modal/bottom-modal.wxml' );
	;__wxRoute = "package/goods-details-dynamic/bottom-modal/bottom-modal";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/bottom-modal/bottom-modal.js";define("package/goods-details-dynamic/bottom-modal/bottom-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{isShow:{type:Boolean,value:!1}},methods:{goodsShareTofriends:function(){this.triggerEvent("goodsShareTofriends")},goGoodsShare:function(){this.triggerEvent("goGoodsShare")},hiddenModal:function(){this.setData({isShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/bottom-modal/bottom-modal.js'});require("package/goods-details-dynamic/bottom-modal/bottom-modal.js");$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./package/goods-details-dynamic/coupons-item/coupons-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/coupons-item/coupons-item.wxml'] = [$gwx1_XC_13, './package/goods-details-dynamic/coupons-item/coupons-item.wxml'];else __wxAppCode__['package/goods-details-dynamic/coupons-item/coupons-item.wxml'] = $gwx1_XC_13( './package/goods-details-dynamic/coupons-item/coupons-item.wxml' );
	;__wxRoute = "package/goods-details-dynamic/coupons-item/coupons-item";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/coupons-item/coupons-item.js";define("package/goods-details-dynamic/coupons-item/coupons-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{leftText:{type:String,value:""},rightText:{type:String,value:""},condition:{type:Number,value:0}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/coupons-item/coupons-item.js'});require("package/goods-details-dynamic/coupons-item/coupons-item.js");$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-wrapper'])
Z([[7],[3,'showTags']])
Z([3,'groupItem'])
Z([[7],[3,'instructionInfo']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[6],[[7],[3,'groupItem']],[3,'title']],[[6],[[7],[3,'groupItem']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./package/goods-details-dynamic/drug-explain/drug-explain.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
var e2H=_n('view')
_rz(z,e2H,'class',0,e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,1,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(e2H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_v()
_(c8H,o0H)
if(_oz(z,5,f7H,o6H,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
return c8H
}
o4H.wxXCkey=2
_2z(z,3,x5H,e,s,gg,o4H,'groupItem','index','{{index}}')
b3H.wxXCkey=1
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/drug-explain/drug-explain.wxml'] = [$gwx1_XC_14, './package/goods-details-dynamic/drug-explain/drug-explain.wxml'];else __wxAppCode__['package/goods-details-dynamic/drug-explain/drug-explain.wxml'] = $gwx1_XC_14( './package/goods-details-dynamic/drug-explain/drug-explain.wxml' );
	;__wxRoute = "package/goods-details-dynamic/drug-explain/drug-explain";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/drug-explain/drug-explain.js";define("package/goods-details-dynamic/drug-explain/drug-explain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{instructionInfo:{type:Array,value:[]},drugTypes:{type:Array,value:[],observer:function(e){if(e&&e.length){var s=e.join(" | ");this.setData({showTags:!0,drugTypeString:s})}else this.setData({showTags:!1})}},isPrescription:{type:Boolean,value:!1}},data:{drugTypeString:"",showTags:!1},ready:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/drug-explain/drug-explain.js'});require("package/goods-details-dynamic/drug-explain/drug-explain.js");$gwx1_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_15 || [];
function gz$gwx1_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#fff'])
Z([3,'handleNavBackClick'])
Z([3,'handleSetStatusBarAndNavHeight'])
Z([[2,'&&'],[[7],[3,'isDrug']],[[2,'==='],[[7],[3,'packageType']],[1,'web']]])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'name']])
Z([3,'onClickPage'])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'container fst-root'])
Z([[7],[3,'isShowGuide']])
Z([3,'closeGuide'])
Z([3,'goodsDetail'])
Z([1,1])
Z([3,'onScrollPage'])
Z([[7],[3,'scrollTop']])
Z([a,[3,'height:'],[[7],[3,'containerHeight']],[3,'px; position: '],[[2,'?:'],[[2,'||'],[[7],[3,'showShareCard']],[[7],[3,'showCouponPacket']]],[1,'absolute'],[1,'static']]])
Z([3,'onGetFormId'])
Z([3,'true'])
Z([3,'form-button-wrapper-content'])
Z([3,'loop-images-panel'])
Z([[2,'||'],[[2,'!'],[[7],[3,'showTabs']]],[[2,'!'],[[7],[3,'showExplainTab']]]])
Z([3,'onLoopImageChange'])
Z([3,'onLoopImagesShow'])
Z([[7],[3,'showTabs']])
Z([[7],[3,'images']])
Z([[7],[3,'hasShareCardBtn']])
Z(z[22])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,1]],[[2,'!'],[[7],[3,'showExplainTab']]]])
Z([[7],[3,'team_like_act_info']])
Z([[7],[3,'showShareTip']])
Z([3,'sales-info'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'attrs']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'skus']],[1,0]],[3,'real_stock']],[[2,'-'],[1,1]]]],[[2,'<'],[[2,'~'],[[2,'~'],[[6],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'skus']],[1,0]],[3,'real_stock']]]],[1,10]]])
Z(z[30])
Z([3,'purchase-area'])
Z([3,'fixed'])
Z([3,'base-info-area'])
Z([[2,'!'],[[12],[[6],[[7],[3,'utils']],[3,'isEmptyObj']],[[5],[[7],[3,'unifyPrice']]]]])
Z([3,'GOODS_DETAIL_MAIN'])
Z([3,'15'])
Z([3,'44'])
Z([[7],[3,'unifyPrice']])
Z([3,'price-area'])
Z([[7],[3,'originalPrice']])
Z([[7],[3,'currentPrice']])
Z([3,'f44'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'rise']],[[7],[3,'unit']]],[[2,'+'],[[7],[3,'rise']],[[2,'?:'],[[7],[3,'unit']],[[2,'+'],[1,'/'],[[7],[3,'unit']]],[1,'']]],[1,'']])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'onClickDelFood'])
Z([3,'onClickImmediateBuy'])
Z([3,'onClickOutOfStock'])
Z([3,'onFoodDisabled'])
Z([3,'showModalNonsale'])
Z([[7],[3,'cartCountMap']])
Z([3,'detail-item'])
Z([3,'food-count-unit'])
Z([[7],[3,'isGatherPoi']])
Z([1,true])
Z([[7],[3,'rectificationProductInfo']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poi_id_str']])
Z([[7],[3,'poiStatus']])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']])
Z([[7],[3,'skuCountMap']])
Z([[7],[3,'discount']])
Z([[2,'&&'],[[7],[3,'sharegetcoupon_info']],[[6],[[7],[3,'sharegetcoupon_info']],[3,'inviteFriendsActStreamer']]])
Z([[2,'&&'],[[7],[3,'coupons']],[[6],[[7],[3,'coupons']],[3,'length']]])
Z([3,'onClickGetCoupons'])
Z([3,'get-coupons-area'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'coupons']])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'condition']])
Z(z[71])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'&&'],[[7],[3,'activities']],[[6],[[7],[3,'activities']],[3,'length']]])
Z(z[68])
Z(z[69])
Z([[7],[3,'activities']])
Z(z[71])
Z([[6],[[7],[3,'item']],[3,'act_type']])
Z(z[74])
Z(z[71])
Z([[7],[3,'reportData']])
Z([[6],[[7],[3,'item']],[3,'schemeUrl']])
Z([[6],[[7],[3,'item']],[3,'tagIcon']])
Z([[2,'&&'],[[7],[3,'deliveryType']],[[7],[3,'deliveryText']]])
Z([[7],[3,'deliveryType']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'coupons']],[[6],[[7],[3,'coupons']],[3,'length']]],[[2,'&&'],[[7],[3,'activities']],[[6],[[7],[3,'activities']],[3,'length']]]],[[2,'&&'],[[7],[3,'deliveryType']],[[7],[3,'deliveryText']]]])
Z([[6],[[7],[3,'shopData']],[3,'id']])
Z([3,'enterShop'])
Z([3,'shop-enter'])
Z(z[11])
Z([[2,'>'],[[6],[[7],[3,'shopData']],[3,'wm_poi_score']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isDrug']]],[[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'goodsProps']],[[6],[[7],[3,'goodsProps']],[3,'length']]],[[7],[3,'goodsDescribe']]],[[2,'&&'],[[7],[3,'detailsImages']],[[6],[[7],[3,'detailsImages']],[3,'length']]]]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'goodsProps']],[[6],[[7],[3,'goodsProps']],[3,'length']]],[[7],[3,'goodsDescribe']]])
Z([3,'onGoodsPropsShow'])
Z([[7],[3,'goodsDescribe']])
Z([[7],[3,'goodsProps']])
Z([[2,'&&'],[[7],[3,'detailsImages']],[[6],[[7],[3,'detailsImages']],[3,'length']]])
Z([3,'onDetailsImagesShow'])
Z([[7],[3,'detailsImages']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'rectificationProductInfo']],[3,'mach_template']],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'mach_template']],[3,'json_data']]],[[6],[[6],[[6],[[7],[3,'rectificationProductInfo']],[3,'mach_template']],[3,'json_data']],[3,'title']]])
Z([[7],[3,'isExpand']])
Z([3,'onClickPrice'])
Z(z[33])
Z([[2,'!'],[[7],[3,'showFixed']]])
Z([a,[3,'top: '],[[7],[3,'statbarAndNavHeight']],[3,'px;']])
Z(z[34])
Z(z[35])
Z([3,'GOODS_DETAIL_TOP'])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z([[2,'&&'],[[6],[[7],[3,'poiData']],[3,'poi_info']],[[2,'!'],[[7],[3,'isHideShopCart']]]])
Z([3,'onCartUpdate'])
Z([3,'onLocationOpen'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']],[1,9]],[[2,'==='],[[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']],[1,0]]],[[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']],[1,null]])
Z([[7],[3,'di_tui_extra']])
Z([[7],[3,'order_preview_extend']])
Z(z[58])
Z(z[59])
Z([[6],[[7],[3,'poiData']],[3,'poi_info']])
Z([[6],[[7],[3,'poiData']],[3,'shopping_cart']])
Z([[6],[[7],[3,'modalFood']],[3,'activeAttrs']])
Z([[6],[[7],[3,'modalFood']],[3,'activeCount']])
Z([[6],[[7],[3,'modalFood']],[3,'activeSku']])
Z([[6],[[7],[3,'modalFood']],[3,'attrText']])
Z([3,'hideModalFood'])
Z([3,'onClickModalFoodAdd'])
Z([3,'onClickModalFoodBtn'])
Z([3,'onClickModalFoodDel'])
Z([[6],[[7],[3,'modalFood']],[3,'discountInfo']])
Z([[6],[[7],[3,'modalFood']],[3,'lastAction']])
Z([[7],[3,'modalFood']])
Z([[6],[[7],[3,'modalFood']],[3,'original_index']])
Z([[6],[[7],[3,'modalFood']],[3,'price']])
Z([[6],[[7],[3,'modalFood']],[3,'priceOrigin']])
Z([[6],[[7],[3,'modalFood']],[3,'show']])
Z(z[62])
Z([[6],[[7],[3,'modalFood']],[3,'spu']])
Z([[6],[[7],[3,'modalFood']],[3,'unifyPrice']])
Z([3,'hideModalNonsale'])
Z([[6],[[7],[3,'nonsale']],[3,'show']])
Z([[6],[[7],[3,'nonsale']],[3,'status_remind_list']])
Z([3,'onCloseCouponsLayer'])
Z([3,'onGotCoupons'])
Z([3,'onNavigateToLogin'])
Z([3,'onClickGetCoupon'])
Z([3,'onCouponCompleteBtn'])
Z([3,'onCouponDetailsShow'])
Z([3,'onUpdateCouponsComplete'])
Z(z[56])
Z([[7],[3,'getCouponsDetailsNeedUpdate']])
Z([[7],[3,'getCouponsDetailsShow']])
Z([[7],[3,'getCouponsUpdateId']])
Z([3,'onClickPricePopClose'])
Z([[7],[3,'priceDescription']])
Z([[7],[3,'pricePopShow']])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[6],[[7],[3,'shopData']],[3,'id']],[[6],[[7],[3,'fromShareData']],[3,'is']]])
Z([[6],[[7],[3,'shareCanvasConfig']],[3,'show']])
Z([3,'setShareImgUrl'])
Z([[7],[3,'shareCanvasConfig']])
Z([3,'main,sub_meituan,sub_waimai'])
Z([3,'setShareCanvas2Img'])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogSource']])
Z([[6],[[7],[3,'popGroupAData']],[3,'dialogType']])
Z([[6],[[7],[3,'popGroupAData']],[3,'discountInfo']])
Z(z[188])
Z([[6],[[7],[3,'popGroupAData']],[3,'poiInfo']])
Z([[6],[[7],[3,'popGroupAData']],[3,'productInfo']])
Z(z[171])
Z([3,'onCloseActivityBanner'])
Z([[7],[3,'hasLogin']])
Z([[6],[[7],[3,'activityBanner']],[3,'lxProps']])
Z([[7],[3,'inviteFriendsActPop']])
Z([[6],[[7],[3,'activityBanner']],[3,'show']])
Z([3,'goGoodsShare'])
Z([3,'goodsShareTofriends'])
Z([[7],[3,'isShowShareModal']])
Z([[7],[3,'msgRequestArgs']])
Z([3,'closePopGroupADialog'])
Z(z[206])
Z([3,'openPopGroupAFace2Face'])
Z([3,'openPopGroupAPoster'])
Z([3,'popGroupALxReport'])
Z([3,'setPopGroupAPosterImgUrl'])
Z([[6],[[7],[3,'popGroupAData']],[3,'commonInfo']])
Z(z[190])
Z(z[191])
Z([[7],[3,'popGroupADialogVisible']])
Z(z[192])
Z(z[188])
Z(z[194])
Z(z[195])
Z([[6],[[7],[3,'popGroupAData']],[3,'qrcodeInfo']])
Z([a,[3,'display: '],[[2,'?:'],[[7],[3,'popGroupADialogVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'popGroupAFace2FaceVisible']])
Z([3,'backPopGroupADialog'])
Z(z[212])
Z(z[190])
Z(z[191])
Z(z[192])
Z(z[188])
Z(z[194])
Z(z[195])
Z(z[220])
Z(z[223])
Z(z[212])
Z(z[190])
Z(z[191])
Z(z[192])
Z(z[188])
Z(z[194])
Z(z[195])
Z(z[220])
Z([a,z[221][1],[[2,'?:'],[[7],[3,'popGroupAPosterVisible']],[1,'flex'],[1,'none']]])
Z([[7],[3,'showCouponPacket']])
Z([3,'displayCouponPacket'])
Z([3,'hiddenCouponPacket'])
Z([[7],[3,'listOfCouponPacket']])
Z(z[188])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_15=true;
var x=['./package/goods-details-dynamic/goods-details.wxml','../../pages/base-template.wxml','./goods-details-occupied.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_15_1()
var oBI=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var lCI=_n('view')
var aDI=_mz(z,'sg-custom-nav',['bgColor',0,'bind:handleNavBackClick',1,'bind:handleSetStatusBarAndNavHeight',1,'showDrugLogo',2,'title',3],[],e,s,gg)
_(lCI,aDI)
var tEI=_mz(z,'view',['bindtap',5,'capture-bind:touchstart',1,'class',2],[],e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,8,e,s,gg)){eFI.wxVkey=1
var hMI=_mz(z,'guide-collection',['bind:closeCbk',9,'curPage',1,'mode',2],[],e,s,gg)
_(eFI,hMI)
}
var oNI=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',12,'scrollTop',1,'style',2],[],e,s,gg)
var cOI=_mz(z,'form',['bind:submit',15,'reportSubmit',1],[],e,s,gg)
var oPI=_n('view')
_rz(z,oPI,'class',17,e,s,gg)
var cZI=_n('view')
var o2I=_n('view')
_rz(z,o2I,'class',18,e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,19,e,s,gg)){c3I.wxVkey=1
var l5I=_mz(z,'loop-images',['bind:loopImageChange',20,'bind:onLoopImagesShow',1,'hideCounter',2,'images',3],[],e,s,gg)
_(c3I,l5I)
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,24,e,s,gg)){o4I.wxVkey=1
}
c3I.wxXCkey=1
c3I.wxXCkey=3
o4I.wxXCkey=1
_(cZI,o2I)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,25,e,s,gg)){h1I.wxVkey=1
var a6I=_v()
_(h1I,a6I)
if(_oz(z,26,e,s,gg)){a6I.wxVkey=1
}
a6I.wxXCkey=1
}
h1I.wxXCkey=1
_(oPI,cZI)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,27,e,s,gg)){lQI.wxVkey=1
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,28,e,s,gg)){aRI.wxVkey=1
}
var t7I=_n('view')
_rz(z,t7I,'class',29,e,s,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,30,e,s,gg)){e8I.wxVkey=1
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,31,e,s,gg)){b9I.wxVkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
_(oPI,t7I)
var o0I=_mz(z,'view',['class',32,'id',1],[],e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',34,e,s,gg)
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,35,e,s,gg)){fCJ.wxVkey=1
var cDJ=_mz(z,'unify-price',['identify',36,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],e,s,gg)
_(fCJ,cDJ)
}
else{fCJ.wxVkey=2
var hEJ=_mz(z,'flash-price',['class',40,'originPrice',1,'price',2,'size',3,'unit',4],[],e,s,gg)
_(fCJ,hEJ)
}
var oFJ=_mz(z,'food-count-unit',['bind:onClickAddFood',45,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickImmediateBuy',3,'bind:onClickOutOfStock',4,'bind:onFoodDisabled',5,'bind:showModalNonsale',6,'cartCountMap',7,'foodItem',8,'id',9,'isGatherPoi',10,'isShowBtnTip',11,'item',12,'poiId',13,'poiIdStr',14,'poiStatus',15,'poiType',16,'skuCountMap',17],[],e,s,gg)
_(oBJ,oFJ)
fCJ.wxXCkey=1
fCJ.wxXCkey=3
fCJ.wxXCkey=3
_(o0I,oBJ)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,63,e,s,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
_(oPI,o0I)
var tSI=_v()
_(oPI,tSI)
if(_oz(z,64,e,s,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(oPI,eTI)
if(_oz(z,65,e,s,gg)){eTI.wxVkey=1
var cGJ=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
var lIJ=function(tKJ,aJJ,eLJ,gg){
var oNJ=_mz(z,'coupons-item',['condition',72,'index',1,'leftText',2,'rightText',3],[],tKJ,aJJ,gg)
_(eLJ,oNJ)
return eLJ
}
oHJ.wxXCkey=4
_2z(z,70,lIJ,e,s,gg,oHJ,'item','idx','{{idx}}')
_(eTI,cGJ)
}
var bUI=_v()
_(oPI,bUI)
if(_oz(z,76,e,s,gg)){bUI.wxVkey=1
var xOJ=_v()
_(bUI,xOJ)
var oPJ=function(cRJ,fQJ,hSJ,gg){
var cUJ=_mz(z,'activities-item',['actType',81,'desc',1,'index',2,'reportData',3,'schemeUrl',4,'tagIcon',5],[],cRJ,fQJ,gg)
_(hSJ,cUJ)
return hSJ
}
xOJ.wxXCkey=4
_2z(z,79,oPJ,e,s,gg,xOJ,'item','idx','{{idx}}')
}
var oVI=_v()
_(oPI,oVI)
if(_oz(z,87,e,s,gg)){oVI.wxVkey=1
var oVJ=_v()
_(oVI,oVJ)
if(_oz(z,88,e,s,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
}
var xWI=_v()
_(oPI,xWI)
if(_oz(z,89,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(oPI,oXI)
if(_oz(z,90,e,s,gg)){oXI.wxVkey=1
var lWJ=_mz(z,'view',['bindtap',91,'class',1,'data-from',2],[],e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,94,e,s,gg)){aXJ.wxVkey=1
}
aXJ.wxXCkey=1
_(oXI,lWJ)
}
var fYI=_v()
_(oPI,fYI)
if(_oz(z,95,e,s,gg)){fYI.wxVkey=1
var tYJ=_v()
_(fYI,tYJ)
if(_oz(z,96,e,s,gg)){tYJ.wxVkey=1
var o2J=_mz(z,'goods-properties',['bind:onGoodsPropsShow',97,'goodsDescribe',1,'goodsProps',2],[],e,s,gg)
_(tYJ,o2J)
}
var eZJ=_v()
_(fYI,eZJ)
if(_oz(z,100,e,s,gg)){eZJ.wxVkey=1
var x3J=_mz(z,'goods-details-images',['bind:onDetailsImagesShow',101,'images',1],[],e,s,gg)
_(eZJ,x3J)
}
var b1J=_v()
_(fYI,b1J)
if(_oz(z,103,e,s,gg)){b1J.wxVkey=1
var o4J=_v()
_(b1J,o4J)
if(_oz(z,104,e,s,gg)){o4J.wxVkey=1
}
o4J.wxXCkey=1
}
tYJ.wxXCkey=1
tYJ.wxXCkey=3
eZJ.wxXCkey=1
eZJ.wxXCkey=3
b1J.wxXCkey=1
}
var f5J=_n('price-description')
_rz(z,f5J,'bind:clickPrice',105,e,s,gg)
_(oPI,f5J)
lQI.wxXCkey=1
aRI.wxXCkey=1
tSI.wxXCkey=1
eTI.wxXCkey=1
eTI.wxXCkey=3
bUI.wxXCkey=1
bUI.wxXCkey=3
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
fYI.wxXCkey=3
_(cOI,oPI)
_(oNI,cOI)
_(tEI,oNI)
var c6J=_mz(z,'view',['class',106,'hidden',1,'style',2],[],e,s,gg)
var o8J=_n('view')
_rz(z,o8J,'class',109,e,s,gg)
var c9J=_v()
_(o8J,c9J)
if(_oz(z,110,e,s,gg)){c9J.wxVkey=1
var o0J=_mz(z,'unify-price',['identify',111,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],e,s,gg)
_(c9J,o0J)
}
else{c9J.wxVkey=2
var lAK=_mz(z,'flash-price',['class',115,'originPrice',1,'price',2,'size',3,'unit',4],[],e,s,gg)
_(c9J,lAK)
}
var aBK=_mz(z,'food-count-unit',['bind:onClickAddFood',120,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickImmediateBuy',3,'bind:onClickOutOfStock',4,'bind:onFoodDisabled',5,'bind:showModalNonsale',6,'cartCountMap',7,'foodItem',8,'id',9,'isGatherPoi',10,'item',11,'poiId',12,'poiIdStr',13,'poiStatus',14,'poiType',15,'skuCountMap',16],[],e,s,gg)
_(o8J,aBK)
c9J.wxXCkey=1
c9J.wxXCkey=3
c9J.wxXCkey=3
_(c6J,o8J)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,137,e,s,gg)){h7J.wxVkey=1
}
h7J.wxXCkey=1
_(tEI,c6J)
var bGI=_v()
_(tEI,bGI)
if(_oz(z,138,e,s,gg)){bGI.wxVkey=1
var tCK=_mz(z,'cart',['bind:onCartUpdate',139,'bind:onLocationOpen',1,'buzType',2,'cartExtendInfo',3,'orderPreviewExtend',4,'poiId',5,'poiIdStr',6,'poiInfo',7,'shoppingCart',8],[],e,s,gg)
_(bGI,tCK)
}
var eDK=_mz(z,'modal-food',['activeAttrs',148,'activeCount',1,'activeSku',2,'attrText',3,'bind:hideModalFood',4,'bind:onClickModalFoodAdd',5,'bind:onClickModalFoodBtn',6,'bind:onClickModalFoodDel',7,'discountInfo',8,'lastAction',9,'modalFood',10,'originalIndex',11,'price',12,'priceOrigin',13,'show',14,'skuCountMap',15,'spu',16,'unifyPrice',17],[],e,s,gg)
_(tEI,eDK)
var bEK=_mz(z,'nonsale',['bind:hideModalNonsale',166,'show',1,'statusRemindList',2],[],e,s,gg)
_(tEI,bEK)
var oFK=_mz(z,'get-coupons-details-popup',['bind:closeCouponLayer',169,'bind:gotCoupon',1,'bind:navigateToLogin',2,'bind:onClickGetCoupon',3,'bind:onCouponCompleteBtn',4,'bind:onCouponDetailsShow',5,'bind:updateComplete',6,'isDetail',7,'needUpdate',8,'show',9,'updateId',10],[],e,s,gg)
_(tEI,oFK)
var xGK=_mz(z,'price-description-pop',['bind:clickPricePopClose',180,'priceDescription',1,'show',2],[],e,s,gg)
_(tEI,xGK)
var oHI=_v()
_(tEI,oHI)
if(_oz(z,183,e,s,gg)){oHI.wxVkey=1
var oHK=e_[x[0]].j
_ic(x[2],e_,x[0],e,s,oHI,gg);
oHK.pop()
}
var xII=_v()
_(tEI,xII)
if(_oz(z,184,e,s,gg)){xII.wxVkey=1
}
var oJI=_v()
_(tEI,oJI)
if(_oz(z,185,e,s,gg)){oJI.wxVkey=1
var fIK=_mz(z,'share-canvas',['bindtempfile',186,'config',1,'packageType',2],[],e,s,gg)
_(oJI,fIK)
}
var cJK=_mz(z,'async-share-canvas-2',['bind:tempfile',189,'dialogSource',1,'dialogType',2,'discountInfo',3,'packageType',4,'poiInfo',5,'productInfo',6],[],e,s,gg)
_(tEI,cJK)
var hKK=_mz(z,'activity-banner',['bind:navigateToLogin',196,'bind:onCloseActivityBanner',1,'hasLogin',2,'lxProps',3,'proData',4,'show',5],[],e,s,gg)
_(tEI,hKK)
var oLK=_mz(z,'bottom-modal',['bindgoGoodsShare',202,'bindgoodsShareTofriends',1,'isShow',2],[],e,s,gg)
_(tEI,oLK)
var cMK=_n('msg-box')
_rz(z,cMK,'msgRequestArgs',205,e,s,gg)
_(tEI,cMK)
var oNK=_mz(z,'async-pop-group-a-dialog',['bind:close',206,'bind:onCancelClick',1,'bind:onFace2FaceClick',2,'bind:onPosterClick',3,'bind:popGroupALxReport',4,'bind:tempfile',5,'commonInfo',6,'dialogSource',7,'dialogType',8,'dialogVisible',9,'discountInfo',10,'packageType',11,'poiInfo',12,'productInfo',13,'qrcodeInfo',14,'style',15],[],e,s,gg)
_(tEI,oNK)
var fKI=_v()
_(tEI,fKI)
if(_oz(z,222,e,s,gg)){fKI.wxVkey=1
var lOK=_mz(z,'async-pop-group-a-face2face',['bind:close',223,'commonInfo',1,'dialogSource',2,'dialogType',3,'discountInfo',4,'packageType',5,'poiInfo',6,'productInfo',7,'qrcodeInfo',8],[],e,s,gg)
_(fKI,lOK)
}
var aPK=_mz(z,'async-pop-group-a-poster',['bind:close',232,'commonInfo',1,'dialogSource',2,'dialogType',3,'discountInfo',4,'packageType',5,'poiInfo',6,'productInfo',7,'qrcodeInfo',8,'style',9],[],e,s,gg)
_(tEI,aPK)
var cLI=_v()
_(tEI,cLI)
if(_oz(z,242,e,s,gg)){cLI.wxVkey=1
var tQK=_mz(z,'async-restaurant-and-goods-detail-share-coupon-packet',['bind:displayCouponPacket',243,'bind:hiddenCouponPacket',1,'couponList',2,'packageType',3],[],e,s,gg)
_(cLI,tQK)
}
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
xII.wxXCkey=1
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
fKI.wxXCkey=3
cLI.wxXCkey=1
cLI.wxXCkey=3
_(lCI,tEI)
_(r,lCI)
oBI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/goods-details.wxml'] = [$gwx1_XC_15, './package/goods-details-dynamic/goods-details.wxml'];else __wxAppCode__['package/goods-details-dynamic/goods-details.wxml'] = $gwx1_XC_15( './package/goods-details-dynamic/goods-details.wxml' );
	;__wxRoute = "package/goods-details-dynamic/goods-details";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/goods-details.js";define("package/goods-details-dynamic/goods-details.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../utils/array-equal-ignore-order.js"),s=require("./data-processor.js"),r=i(require("../utils/rpxTranslate.js")),n=i(require("./goods-details-api.js")),d=i(require("../../utils/urlUtils.js")),_=require("../../api/index.js"),u=require("../../utils/business/jump-in-deal/index.js"),p=i(require("../../utils/business/errorInfoReport.js")),c=i(require("../../utils/throttle.js")),h=require("../../adapter/index.js"),l=i(require("../../pages/base.js")),v=require("../../actions/poi.js"),g=i(require("../../utils/ab-util.js")),f=require("../../utils/business/follow-order.js"),m=require("../../wmfe-ad-report/reportAdEvent.js"),w=require("../../wmfe-ad-report/ReportType.js"),b=(require("../../constants.js"),require("../../components/cart/cart-ui/js/submit.js")),y=(require("../../utils/business/sg-link-data.js"),require("../../constants.js")),k=y.B_FOOD,S=y.SHARE_MESSAGES_RESTAURANT,x=y.URL_PREFIX,D=y.FOOD_IMG_DEFAULT,I=y.SHOP_IMG_DEFAULT,P=require("../../api/analytics.js"),C=P.event,T=P.manual_pv,q=require("../../utils/random-item.js"),A=require("../../utils/mix.js"),L=require("../../weapp-redux/index.js").connect,j=require("../../utils/ipx.js"),G=require("../../components/food-count-unit/food-count-unit-require.js"),U=require("../../components/modal-food/modal-food-require.js"),F=require("../../components/modal-nonsale/modal-nonsale-require.js"),M=require("../../utils/pop-group-a-dialog-mixin.js"),B=require("./log.js"),E=require("./goods-detail-log.js"),O=require("../../utils/get-poi-id.js"),R=h.wxAPI.navigateTo,N=h.wxAPI.switchTab,V=h.wxAPI.redirectTo,H=a(a({pageTokenMetric:"WXGoodsDetails",data:{packageType:"main",relatedSpuList:[],isLoading:!0,containerHeight:0,isDrug:!1,images:[],title:"",drugSpec:"",drugMedicineIcons:[],monthlySale:0,month_saled_content:"",goodsNum:-1,currentPrice:"",unit:"",originalPrice:"",addedGoodsNum:0,status:0,poiStatus:1,discountIcon:"",discount:"",showFixed:!1,drugDesc:"",coupons:[],getCouponsUpdateId:1,getCouponsDetailsNeedUpdate:!1,getCouponsDetailsShow:!1,activities:[],deliveryType:"",deliveryTypeWidth:0,deliveryText:"",goodsProps:[],drugProps:[],goodsDescribe:"",detailsImages:[],pricePopShow:!1,drugPremissionPopShow:!1,rectificationProductInfo:null,isIpx:j(),fromShareData:{is:!1,price:0},showShareTip:!1,showEnterShopFixed:!1,shareCanvasConfig:{show:!1,pic_url:"",currentPrice:0,originPrice:0},isInDelivery:!0,shopData:{id:"",poi_id_str:"",pic_url:"",name:"",wm_poi_score:0,distance:""},activityBanner:{show:!1,lxProps:{poi_id:"",spu_id:null,activity_id:null}},spuId:"",skuId:"",poiId:"",share_activity_uuid:"",sharegetcoupon_info:null,inviteFriendsActPop:null,isShowGuide:!1,isShowShareModal:!1,reportData:{poi_id:"",spu_id:"",sku_id:"",activity_id:""},share_token:null,isExpand:!1,foldText:"",showExplainTab:!1,showTabs:!1,tabContext:"",instructionInfo:[],drugTypes:[],currentImageIndex:1,showShareCard:!1,showCouponPacket:!1,hasShareCardBtn:!1,shareCardInfo:{},listOfCouponPacket:[],sourceType:"goods",showSharePanel:!1,ad_info:null,isGatherPoi:!1,isHideShopCart:!1},pageName:"goods-details",shareData:{imgUrl:""},readyInit:function(){var i=this;wx.getSystemInfo({success:function(t){var e=t.windowHeight;i.setData({containerHeight:e})}}),h.Storage.getStorage("shareTipShowed").then((function(t){t||(h.Storage.setStorage("shareTipShowed",!0),i.setData({showShareTip:!0}),i._logShareTipView(),setTimeout((function(){i.data.sharegetcoupon_info&&i.data.sharegetcoupon_info.floating_interval_time||i.setData({showShareTip:!1})}),5e3))}))},onPreLoad:function(i){var t=i.poi_id,e=i.poi_id_str,o=void 0===e?"":e,s=i.spu_id,r=i.sku_id,d=i.spu_tag,_=i.activity_tag,u=i.poi_status,p=i.buz_type,c=i.share_activity_uuid,h=i.unionId,l=void 0===h?"":h,v=i.salesId,g=void 0===v?"":v,f=i.agencyId,m=void 0===f?"":f,w=i.team_id,b=void 0===w?"":w,y=i.extra,k=void 0===y?"{}":y,S={};try{S=JSON.parse(k)}catch(i){}var x=a({unionId:l,salesId:g,agencyId:m},S);return new n.default({poiId:t,spuId:s,skuId:r,spuTag:d,activityTag:_,poiStatus:u,isDrug:p-0==9,share_activity_uuid:c,poi_id_str:o,team_id:b}).getProductInfo(x)},reload:function(i){var t=i.poi_id,e=void 0===t?"":t,a=i.poi_id_str,o=void 0===a?"":a,r=i.spu_id,d=void 0===r?"":r,_=i.sku_id,u=void 0===_?"":_,p=i.spu_tag,c=void 0===p?"":p,h=i.activity_tag,l=void 0===h?"":h,v=i.buz_type,g=void 0===v?0:v,f=i.poi_status,m=void 0===f?0:f,w=i.is_share,b=void 0!==w&&w,y=i.share_activity_uuid,k=void 0===y?"":y,S=i.team_id,x=void 0===S?"":S,D=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.poi_id=e,this.poi_id_str=o,this.spu_id=d,this.sku_id=u,this.spu_tag=c,this.activity_tag=l,this.buz_type=g,this.poi_status=m,this.is_share=b,this.setData({poiId:e,poi_id_str:o,spuId:d,skuId:u,isDrug:g-0==9,"reportData.poi_id":O(e,o),"reportData.spu_id":d,"reportData.sku_id":u,"reportData.activity_id":k}),this.goodsDetailsApi=new n.default({poiId:e,spuId:d,skuId:u,spuTag:c,activityTag:l,poiStatus:m,isDrug:this.data.isDrug,share_activity_uuid:k,poi_id_str:o,team_id:x}),this.dataProcessor||(this.dataProcessor=new s.DataProcessor(this.data.isDrug)),this._loadAndProcessProductInfoData(D),this.isLoaded=!0},onLoad:function(i){var t=i;t.spu_id||h.CatError.addError("动态化接口预加载失败-detail",JSON.stringify(t),!0),this.handleGetCoupon(t.couponInfo),t=(0,u.handleOnLoadArg)(t),this.preLoadData=t;var e=t,a=e.from,o=e.price,s=e.spu_id,r=e.poi_id,n=e.poi_id_str,d=e.share_activity_uuid,_=e.sharer_token,p=e.g_source,c=e.team_id,l=e.abtest,v=e.share_product_info,g=e.di_tui_extra,f=void 0===g?"{}":g,m=e.order_preview_extend,w=void 0===m?"{}":m,b=e.channel_id,y=e.rule_id,k=e.ad_info,S=e.supply_poi_sku;e.buz_type,e.g_sg_link_data;this.setCpsUnpl(t),this.setAdInfo(k),this.team_id=c,this.lxParams={channel_id:b||-999,cancel_from:a||-999,rule_id:y||-999,teamId:c||-999},this.share_product_info=v,this.abtest=l,this.g_source=p,this.setPopGroupALxGlobalParams({cancel_from:a||-999}),this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.readyInit(),!this.data.hasLogin&&_&&(h.Storage.setStorage("sharer_token",_),this.afterLoginBind());var x={},D={};try{this.supply_poi_sku=S?JSON.parse(decodeURIComponent(S)):{}}catch(i){}try{x=JSON.parse(decodeURIComponent(f)||"{}")}catch(i){console.log(i)}try{D=JSON.parse(decodeURIComponent(w)||"{}")}catch(i){console.log(i)}this.setData({di_tui_extra:x,order_preview_extend:D,share_token:_,share_activity_uuid:d||"","activityBanner.lxProps.poi_id":O(r,n),"activityBanner.lxProps.spu_id":s,"activityBanner.lxProps.activity_id":d||"",isHideShopCart:!(!this.supply_poi_sku||!this.supply_poi_sku.supply_poi_id_str)}),/^(wxapp_food)$/i.test(a)&&this.setData({showEnterShopFixed:!0,"fromShareData.price":o,"fromShareData.is":!0}),this.isLoaded=!1,this.loading(!1),this.reload(t,!0),this.setData({msgRequestArgs:{wm_poi_id:this.poi_id,poi_id_str:this.poi_id_str,spu_id:this.spu_id,page_type:5}})},setCpsUnpl:function(){},handleGetCoupon:function(i){var a=this;return e(t().mark((function e(){var o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!i){t.next=14;break}return t.prev=1,a.autoGetCoupon=(0,_.receiveCoupon)({couponInfo:decodeURIComponent(i)}),a.getCoupon=!0,t.next=6,a.autoGetCoupon;case 6:o=t.sent,a.toast({message:o.toast}),t.next=14;break;case 10:t.prev=10,t.t0=t.catch(1),a.toast({message:t.t0.msg}),console.log("自动领券失败！",t.t0);case 14:case"end":return t.stop()}}),e,null,[[1,10]])})))()},setAdInfo:function(i){if(i)try{var t=JSON.parse(decodeURIComponent(i));this.setData({ad_info:t})}catch(i){}},setSceneVal:function(){var i="";wx.getSystemInfo({success:function(t){i=t.environment}}),1007===(wx.getLaunchOptionsSync()||{}).scene&&(this.utm_pagesource="wxwork"===i||wx.qy?1:0)},onShow:function(){var i=this;return e(t().mark((function e(){var o,s,r,n,d,_,u,c,h,l,v,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o="",t.prev=1,t.next=4,(0,f.getUnplFromRemote)();case 4:o=t.sent,t.next=10;break;case 7:t.prev=7,t.t0=t.catch(1),p.default.reportErrorInfo("get-unpl-failed",t.t0);case 10:if(i.setSceneVal(),s=i.supply_poi_sku||{},r=s.is_collection_store,n=void 0===r?0:r,d=s.supply_poi_id_str,_=s.supply_spu_id,u=s.supply_sku_id,c=a({poi_id:O(i.poi_id,i.poi_id_str),abtest:i.abtest||-999,sku_id:i.sku_id,spu_id:i.spu_id,source_from:i.team_id?0:1,custom:a({spu_id:i.spu_id,sku_id:i.sku_id,g_source:i.g_source,utm_pagesource:i.utm_pagesource,unpl:o||(0,f.getUnplFromStorage)()||"",bu_id:i.data.isDrug?2:void 0,abtest:i.abtest||-999,source_from:i.team_id?0:1,is_collection_store:n,supplier_poi_id:d,supplier_spu_id:_,supplier_sku_id:u},i.lxParams)},i.lxParams),h=(0,m.reportAdEvent)({lab:c,ad_info:i.data.ad_info,type:[w.ReportType.PV]}),T({val_lab:h||c,c_id:"c_waimai_4bfq4mhm"}),(l=getApp()).isGoodsDetails=!0,v=l.afterLoginAction,C({event_type:"view",val_bid:"b_waimai_acsqglo2_mv",val_lab:{poi_id:O(i.poi_id,i.poi_id_str),spu_id:i.spu_id,custom:{sku_id:i.spu_id,activity_id:i.data.share_activity_uuid||null,template_type:i.data.share_activity_uuid?2:1}}}),i.data.coupons&&i.data.coupons.length&&C({event_type:"view",val_lab:{poi_id:O(i.poi_id,i.poi_id_str),custom:{spu_id:i.spu_id,sku_id:i.spu_id,status:i.__logCoupons()}},val_bid:"b_waimai_w9i2kltz_mv"}),g=function(){i.reload({poi_id:i.poi_id,poi_id_str:i.poi_id_str,spu_id:i.spu_id,sku_id:i.sku_id,spu_tag:i.spu_tag,activity_tag:i.activity_tag,buz_type:i.buz_type,poi_status:i.poi_status,is_share:i.is_share,share_activity_uuid:i.data.share_activity_uuid,team_id:i.team_id})},v&&(l.afterLoginAction="","activityBanner"===v&&g()),!i.isLoaded){t.next=24;break}return t.abrupt("return");case 24:g();case 25:case"end":return t.stop()}}),e,null,[[1,7]])})))()},onScrollPage:(0,c.default)((function(){this.data.showShareTip&&this.setData({showShareTip:!1})}),10),onClickPage:function(){this.data.showShareTip&&this.setData({showShareTip:!1})},calculateMoreText:function(){var i=this,t=this.data.rectificationProductInfo,e=t&&t.mach_template&&t.mach_template.json_data;if(e&&e.title&&e.content){var a=wx.getSystemInfoSync(),o=wx.createSelectorQuery().in(this);o.select("#warning-massage-title").boundingClientRect(),o.exec((function(t){if(t&&t.length&&t[0]){var o=t[0].width,s=(o=750*o/a.windowWidth)/e.title.length;if(e.content.length*s/582>2){var r=Math.floor(1082/s)-1,n="".concat(e.content.slice(0,r),"...");i.setData({foldText:n,isExpand:!0})}else i.setData({foldText:e.content,isExpand:!1})}}))}},onTapWarnMore:function(){var i=this.data.rectificationProductInfo,t=i&&i.mach_template&&i.mach_template.json_data;this.setData({foldText:t.content,isExpand:!1})},enterShop:function(i){var t="";switch(i.currentTarget.dataset.from){case 1:t="b_waimai_w75rjchz_mc";break;case 2:t="b_waimai_7220nxdx_mc";break;case 3:t="b_waimai_fge0h9eq_mc";break;default:t=""}C({event_type:"click",val_bid:t,val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{sku_id:this.sku_id}}});var e="pages/restaurant/restaurant",a="/".concat(e,"?poi_id=").concat(this.poi_id,"&poi_id_str=").concat(this.poi_id_str||"");this.team_id&&(a="/".concat(e,"?poi_id=").concat(this.poi_id,"&poi_id_str=").concat(this.poi_id_str||"","&team_id=").concat(this.team_id));var o=getCurrentPages();if(o.length>1){var s=-1,r=o.length;o.map((function(i,t){return i&&(i.route.includes(e)||i.route.includes("sub-trade/restaurant/restaurant"))&&(s=t),!0})),s>-1?wx.navigateBack({delta:r-s-1}):V({url:a})}else V({url:a})},onClickBasecomponent:function(i){this._onClickBaseComponent(i.detail)},onClickDrupDesc:function(){},onClickGetCoupons:function(){this.setData({getCouponsDetailsShow:!0,getCouponsDetailsNeedUpdate:!0});var i="b_waimai_w9i2kltz_mc",t={poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id,status:this.__logCoupons()}},e=(0,m.reportAdEvent)({bid:i,lab:t,ad_info:this.data.ad_info,type:[w.ReportType.clickLx],adParamType:w.AdParamType.NoCharge});C({event_type:"click",val_bid:i,val_lab:e||t})},onCouponCompleteBtn:function(){C({event_type:"click",val_bid:"b_waimai_eua351yy_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id}}})},getCouponById:function(i){return this.data.coupons.find((function(t){return t.coupon_id===i}))||{}},onCouponDetailsShow:function(i){var t=i.detail,e=t.index,a=t.is_new,o=t.status,s=t.coupon_id;C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id,index:e,coupon_id:s,coupon_source:this.getCouponById(s).coupon_type,status:o,is_new:a?1:0}},val_bid:"b_waimai_fyklpr26_mv"})},onClickGetCoupon:function(i){var t=i.detail,e=t.index,a=t.is_new,o=t.coupon_id,s=t.coupon_source;C({event_type:"click",val_bid:"b_waimai_4t9fg7ya_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id,index:e,is_new:a?1:0,coupon_id:o,coupon_source:s}}})},__logClickMultiSpuBtn:function(){var i="b_waimai_fi7dv005_mc",t={poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id,position:this.data.showFixed?1:0}},e=(0,m.reportAdEvent)({bid:i,lab:t,ad_info:this.data.ad_info,type:[w.ReportType.clickLx],adParamType:w.AdParamType.NoCharge});C({event_type:"click",val_bid:i,val_lab:e||t})},__logViewFoodModal:function(){C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id}},val_bid:"b_waimai_92jx5p7c_mv"}),C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id}},val_bid:"b_waimai_e4vjgha4_mv"})},__logCoupons:function(){for(var i=this.data.coupons,t=0;t<i.length;t++)if(1===i[t].coupon_status)return 1;return 0},__logFoodConutUnitShow:function(i){try{var t=[this.data.rectificationProductInfo,this.data.poiStatus,this.data.cartCountMap,this.data.showFixed,"detail-item"===i,-1],e=t[0],a=t[1],o=t[2],s=t[3],r=t[4];1===a&&(e.skus.length>1||e.attrs.length>0)&&!this.data.modalFood.show?C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id,position:s?1:0}},val_bid:"b_waimai_fi7dv005_mv"}):0===e.status&&1===a&&o&&e.id&&0===(o[e.id]||0)?C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id,position:s?1:0}},val_bid:r?"b_waimai_asdkvev4_mv":"b_waimai_e4vjgha4_mv"}):o&&e.id&&1===(o[e.id]||0)&&(C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id,position:s?1:0}},val_bid:r?"b_waimai_5xy2x7o0_mv":"b_waimai_e4vjgha4_mv"}),C({event_type:"view",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.spu_id,position:s?1:0}},val_bid:r?"b_waimai_huaesm8d_mv":"b_waimai_e4vjgha4_mv"}))}catch(i){p.default.reportErrorInfo("log-food-conut-unit-show",JSON.stringify(i))}},onClickPrice:function(){this.setData({pricePopShow:!0})},onClickPricePopClose:function(){this.setData({pricePopShow:!1})},onClickDrugPremission:function(){this.setData({drugPremissionPopShow:!1})},onUpdateCouponsComplete:function(){this.setData({getCouponsDetailsNeedUpdate:!1})},onNavigateToLogin:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{detail:{afterLoginAction:"",type:1}},t=i.detail,e=t.afterLoginAction,a=t.type;this.isLoaded=!1,this._navigateToLogin(e,a)},onCloseCouponsLayer:function(){this.setData({getCouponsDetailsShow:!1})},onGotCoupons:function(i){var t=i.detail,e=t.coupon_id,a=t.coupon_status;if(this.dataProcessor&&this.dataProcessor.originData&&this.dataProcessor.originData.product_coupon_Info){var o=this.dataProcessor.originData.product_coupon_Info.coupons;o.map((function(i){return i.coupon_id===e&&(i.coupon_status=a),!1})),this.setData({coupons:(0,s._getProductCouponsInfo)({coupons:o})})}},onDeliveryImageLoad:function(i){var t=i.detail,e=t.width,a=t.height;this.setData({deliveryTypeWidth:e/a*(0,r.default)(31.4,"px")})},onLoopImagesShow:function(i){var t=i.detail.index;C({event_type:"view",val_bid:"b_waimai_4s8udf7l_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id,index:t}}})},onProductTabClick:function(){this.setData({showExplainTab:!1,currentImageIndex:1}),this.lxClickHeadTab("商品")},onExplainTabClick:function(){this.setData({showExplainTab:!0,currentImageIndex:1}),this.lxClickHeadTab("说明"),this.lxViewExplainPage()},onDrugPropsShow:function(){C({event_type:"view",val_bid:"b_waimai_f9sqimg2_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id}}})},onGoodsPropsShow:function(){C({event_type:"view",val_bid:"b_waimai_f9sqimg2_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id}}})},onDetailsImagesShow:function(i){var t=i.detail.index;C({event_type:"view",val_bid:"b_waimai_6iulad0c_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id,index:t}}})},displayCouponPacket:function(){this.setData({showCouponPacket:!0})},hiddenCouponPacket:function(){this.setData({showCouponPacket:!1})},_lxShareCardBtnView:function(i){this._lxShareCardBtnReport("view","b_waimai_386te945_mv",i)},_lxShareCardBtnClick:function(i){this._lxShareCardBtnReport("click","b_waimai_386te945_mc",i)},_lxShareCardBtnReport:function(i,t){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=this.data.shareCardInfo||{},s=o.lxparams;C({event_type:i,val_bid:t,val_lab:a(a({poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,sku_id:this.sku_id},e),s)})},setListOfCouponPacket:function(i){(i||[]).length<1?this.setData({showCouponPacket:!1,listOfCouponPacket:[]}):this.setData({showCouponPacket:!0,listOfCouponPacket:i})},setShareImgUrl:function(i){this.shareData.imgUrl=i.detail.path},validateFoodShare:function(i){i.poi_info||(i.poi_info={});var t=i.min_price,e=i.poi_info.status,a="",o="";-1===e?(this.setData({isInDelivery:!1}),a=4,o=2):this.setData({isInDelivery:!0});var s=!1,r="",n="",d="";switch(e){case 3:r="本店休息啦",n="逛逛别的",d="继续看看",s=!0,a=1,o=0;break;case 4:r="商家已下线，逛逛别家",n="我知道了",s=!0,a=2,o=1}if(s&&this.data.fromShareData.is)n&&d?this.confirm({message:r,textOK:n,textCancel:d,ok:this.switchTabIndex}):this.alert({message:r,textOK:n,ok:this.switchTabIndex});else{if(!this.data.fromShareData.is)return;var _=this.data.fromShareData.price;_>t?(a=8,o=7,this.toast({message:"该商品有优惠哦，请以当前价格为准"})):_<t&&(a=9,o=6,this.toast({message:"该商品优惠已结束，默认恢复原价，请以当前价格为准哦"}))}(a||o)&&C({event_type:"view",val_bid:"b_spo8r7nu",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{share_price:this.data.fromShareData.price,price:t,page_status:o,message_type:a,sku_id:this.spu_id}}})},switchTabIndex:function(){N({url:"/pages/index/index"})},setShopData:function(i){var t=this;if(i.poi_info&&i.poi_info.id){var e=i.poi_info,a=e.id,o=e.poi_id_str,s=e.pic_url,r=e.name,n=e.wm_poi_score,d=e.distance;this.setData({shopData:{id:a,poi_id_str:o,pic_url:s||I,name:r,wm_poi_score:n,distance:d}},(function(){C({event_type:"view",val_bid:"b_waimai_w75rjchz_mv",val_lab:{poi_id:O(t.poi_id,t.poi_id_str),spu_id:t.spu_id,custom:{sku_id:t.spu_id}}}),t.data.fromShareData.is&&C({event_type:"view",val_bid:"b_waimai_fge0h9eq_mv",val_lab:{poi_id:O(t.poi_id,t.poi_id_str),spu_id:t.spu_id,custom:{sku_id:t.spu_id}}})}))}},setShareData:function(i){var t=this.data.originalPrice,e=i.min_price,a=i.share_tip.share_info,o=a.icon,s=a.title,r=a.weixin_url,n=a.share_label_img,d=getCurrentPages(),_=d[d.length-1].route,u=null;n&&(u=n),this.setData({shareCanvasConfig:{show:!0,pic_url:o||D,pic_url_default:D,activityIcon:u,pageName:_,currentPrice:e,originPrice:t,getCanvasShareImg:"getCanvasShareImgDetail"}}),this.shareData={desc:s,weixin_url:r},C({event_type:"click",val_bid:"b_waimai_417552k4_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{sku_id:this.sku_id,share_price:this.data.fromShareData.price,price:e}}})},goodsShareTofriends:function(){this.setData({isShowShareModal:!1});var i=this.poi_id,t=this.poi_id_str,e=this.spu_id,a=this.sku_id,o=this.data.merChantToolInfo,s=o&&o.activityFlag,r={};if(o&&s){var n=o.activityId,d=o.batchId;r.template_type="",d&&(r.activity_type=1,r.batch_id=d,r.activity_id=n)}r.sku_id=a,C({event_type:"click",val_bid:"b_waimai_jg9yckc7_mc",val_lab:{poi_id:O(i,t),spu_id:e,custom:r}})},goGoodsShare:function(){this.setData({isShowShareModal:!1});var i=this.poi_id,t=this.poi_id_str,e=this.spu_id,a=this.sku_id,o=this.data.merChantToolInfo,s={};if(o&&o.activityFlag){var r=o.activityId,n=o.batchId;s.template_type="",n&&(s.activity_type=1,s.batch_id=n,s.activity_id=r)}s.sku_id=a,C({event_type:"click",val_bid:"b_waimai_9rhv5ppk_mc",val_lab:{poi_id:O(i,t),spu_id:e,custom:s}});var d=(0,h.getStore)().getState().user.user_id,_=o?o.activityId:"",u=o?o.batchId:"";R({url:"/sub-restaurant/goods-share/goods-share?poiId=".concat(i,"&poi_id_str=").concat(t||"","&spuId=").concat(e,"&activityId=").concat(_,"&batchId=").concat(u,"&shareUserId=").concat(d)})},updatePoiData:function(){var i=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i.pageTokenMetric,t.prev=1,t.next=4,i.goodsDetailsApi.getPoiInfo({trace_tag:i.traceTagEnd({tgt_block:k}),share_product_info:i.share_product_info,team_id:i.team_id});case 4:(a=t.sent)&&a.poi_info&&a.poi_info.share_toast?i.toast({message:a.poi_info.share_toast}):i.setListOfCouponPacket(a&&a.poi_info&&a.poi_info.surprise_coupon_list),i.setPoiID(i.poi_id,i.poi_id_str),i.loadedPoiData(a),i.goodsDetailsApi.update({poiStatus:a.poi_info.status}),t.next=13;break;case 11:t.prev=11,t.t0=t.catch(1);case 13:case"end":return t.stop()}}),e,null,[[1,11]])})))()},addDetailPagePoint:function(){h.globalData.detailPageTime&&(h.Metrics.metrics.addPoint({step:"show_end",key:"detail-page-open",duration:Date.now()-(h.globalData.detailPageTime||0)}),h.globalData.detailPageTime=null)},getLastPage:function(){var i=getCurrentPages();return i[i.length-2]||{}},_loadAndProcessProductInfoData:function(){var i=arguments,o=this;return e(t().mark((function e(){var s,r,n,d,_,u,c,l,v,g,f,m,w,b,y,k,S,x,D,I,P,T,q,A,L,j;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=i.length>0&&void 0!==i[0]&&i[0],r=o.pageTokenMetric,t.prev=2,n=(0,h.getStore)().getState(),d=n.poi.data,!o.is_share&&d&&(d.poi_info||{}).poi_id_str===o.poi_id_str){t.next=7;break}return t.next=7,o.updatePoiData();case 7:return _=[o.onPreLoad(o.preLoadData)],s&&o.getLastPage().preloadpromise&&(u=o.getLastPage(),c=u.preloadpromise,_.push(c),o.getLastPage().preloadpromise=null),t.next=12,Promise.race(_);case 12:l=t.sent,p.default.raptorSetMetric("SG".concat(r,"APIRequestSucces"),1,{main:"main"}),Object.assign({id:o.preLoadData.spu_id,spu_tag:o.preLoadData.spu_tag,activity_tag:o.preLoadData.activity_tag,poiStatus:o.preLoadData.poi_status,attrs:[]},l),o.pageMetricsHandler&&o.pageMetricsHandler.pointId&&o.pageMetricsHandler.add({step:"product_info"}),v=(0,h.getStore)().getState(),g=v.poi.data,f=l.related_spu_list||[],(m=f.length)<2?f=[]:(m=m%2==0?m:m-1,f=f.slice(0,m)),l.related_spu_list=[],o.relatedSpuList=f,o.coverProducts({product_spu_list:[l]}),o.replaceCouponList(l),g&&g.poi_info&&(w=9!==g.poi_info.buz_type&&1===g.poi_info.poi_domain_type,o.setData({isGatherPoi:w,isHideShopCart:w&&g.poi_info.hide_shopping_car&&3!==g.poi_info.status})),o.error(),b=null,l&&l.sharegetcoupon_info&&l.sharegetcoupon_info.inviteFriendsActStreamer&&l.sharegetcoupon_info.inviteFriendsActStreamer.inviteFriendsActPop&&(b=l.sharegetcoupon_info.inviteFriendsActStreamer.inviteFriendsActPop),l&&l.sharegetcoupon_info&&l.sharegetcoupon_info.activity_id&&C({event_type:"view",val_bid:"b_waimai_2w0r84dq_mv",val_lab:{poi_id:O(o.poi_id,o.poi_id_str),spu_id:o.spu_id,custom:{activity_id:o.data.share_activity_uuid||null}}}),l.sharegetcoupon_info.floating_interval_time&&o._handleShareTipShow(l.sharegetcoupon_info.floating_interval_time),y=l.product_head_pic_tabs,(k=void 0===y?[]:y)&&k.length&&(S=k[0],x=S.tab_context,D=S.json_data,P=(I=void 0===D?{}:D).drug_instruction_info,T=void 0===P?[]:P,q=I.drug_types,A=void 0===q?[]:q,o.setData({showTabs:!0,tabContext:x,instructionInfo:T,drugTypes:A}),o.lxViewHeadTab()),o.metricsFMP(Object.assign(o.dataProcessor.process(l),{timeDetail:Date.now()-h.globalData.detailPageTime,isLoading:!1,rectificationProductInfo:l,poiStatus:g.poi_info.status,getCouponsUpdateId:o.data.getCouponsUpdateId+1,sharegetcoupon_info:l.sharegetcoupon_info,merChantToolInfo:l.merChantToolInfo,inviteFriendsActPop:b}),{key:s?"detail-fst":"detail-other"},(function(){p.default.raptorSetMetric("SG".concat(r,"PageRenderSuccess"),1,{buzType:(g.poi_info||{}).buz_type,main:"main"}),o.addDetailPagePoint(),o._observeaddGoodsView(),o._getFixedViewTop(),o._getDrugPropertiesViewTop(),o.__logFoodConutUnitShow("detail-item"),o.calculateMoreText()})),o.validateFoodShare(l),o.setShareData(l),o.setShopData(l),o.showGuide(),l.share_tip&&!l.share_tip.share_info&&p.default.reportErrorInfo("api wx_url error",JSON.stringify(l.share_tip)),o.pageMetricsHandler&&o.pageMetricsHandler.pointId&&o.pageMetricsHandler.end(),o.setPopGroupAData(a(a({},l.share_card_info),{},{dialog_type:"goods",dialog_source:"goods-detail"})),t.next=53;break;case 42:if(t.prev=42,t.t0=t.catch(2),L=t.t0.code,j=t.t0.message,1!==L){t.next=48;break}return o.error({message:j,img:"no-business",zindex:1001,countDown:0}),t.abrupt("return");case 48:if(77!==L){t.next=51;break}return o.error({message:j,img:"no-shop",zindex:1001,textOK:"去逛逛",ok:function(){N({url:"/pages/index/index"})}}),t.abrupt("return");case 51:o.error({message:"您的手机网络好像不太流畅哦~",img:"no-net",textOK:"重新加载",zindex:1001,ok:function(){wx.showNavigationBarLoading(),o.error({img:"no-net",message:"正在重新加载.."}),o._loadAndProcessProductInfoData()},countDown:0}),L?p.default.raptorSetMetric("SGWXGoodsDetailsProductAPIRequestFail",1,{code:L,message:j}):p.default.reportErrorInfo("SGWXGoodsDetailsProductAPIReqJsError",t.t0);case 53:case"end":return t.stop()}}),e,null,[[2,42]])})))()},replaceCouponList:function(i){var a=this;return e(t().mark((function e(){var o,s,r,n,d,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=a.dataProcessor.process(i).coupons,!a.getCoupon){t.next=8;break}return t.next=4,a.autoGetCoupon;case 4:s=t.sent,r=s.coupon_id,n=s.coupon_button_text,d=s.coupon_status,-1!==(_=o.findIndex((function(i){return i.coupon_id===r})))&&(o[_].coupon_button_text=n,o[_].coupon_status=d);case 8:a.setPoiCoupons(o);case 9:case"end":return t.stop()}}),e)})))()},_handleShareTipShow:function(i){if(i){var t=h.Storage.getStorageSync("shareTipShowedTime");if(t)(new Date).getTime()-t>36e5*i&&(this.setData({showShareTip:!0}),this._logShareTipView(),h.Storage.setStorageSync("shareTipShowedTime",(new Date).getTime()));else this.setData({showShareTip:!0}),this._logShareTipView(),h.Storage.setStorageSync("shareTipShowedTime",(new Date).getTime())}},_logShareTipView:function(){C({event_type:"view",val_bid:"b_waimai_blw6v8o3_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{sku_id:this.spu_id,activity_id:this.data.share_activity_uuid||null}}})},_getFixedViewTop:function(){var i=this,t=wx.createSelectorQuery().in(this);t.select("#fixed").boundingClientRect(),t.exec((function(t){t&&t.length&&t[0]&&(i.fixedViewHeight=t[0].height)}))},_getDrugPropertiesViewTop:function(){var i=this,t=wx.createSelectorQuery().in(this);t.select("#drugProperties").boundingClientRect(),t.exec((function(t){t&&t.length&&t[0]&&(i.drugPropertiesTop=t[0].top)}))},_observeaddGoodsView:function(){var i=this;this.addGoodsViewObserver&&this.addGoodsViewObserver.disconnect(),this.createIntersectionObserver&&(this.addGoodsViewObserver=this.createIntersectionObserver(),this.addGoodsViewObserver.relativeToViewport({top:-(0,r.default)(this.data.discount?130:110,"px")}).observe(".purchase-area",(function(t){var e=!(t.intersectionRect.height>0);i.data.showFixed!==e&&i.setData({showFixed:e})})))},_onShareAppDesc:function(){try{var i=(0,h.getStore)().getState().poi.data.poi_info.name;return q(S).replace(/å/g,i)}catch(i){console.error(i)}return""},onShareAppMessage:function(i){var t={type:"goods_detail"};p.default.raptorSetMetric("share_cnt",1,t),"menu"===i.from&&p.default.raptorSetMetric("share_menu_cnt",1,t);var e=(((i||{}).target||{}).dataset||{}).sharetype,a=this.data,o=a.shareCanvas2Img,s=(a.popGroupAData||{}).commonInfo;if("bottom-option"===e)return{title:s.sub_card_title,imageUrl:o,path:s.wx_path};var r=(s||{}).share_result;if("menu"===i.from&&"number"==typeof r)return{title:s.sub_card_title,imageUrl:o,path:s.wx_path};if(C({event_type:"click",val_bid:"b_waimai_7cxpvppn_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id}}}),C({event_type:"click",val_bid:"b_waimai_7cxpvppn_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),custom:{spu_id:this.spu_id,sku_id:this.sku_id}}}),this.data.merChantToolInfo&&this.data.merChantToolInfo.activityFlag)try{(0,_.merchanttoolShare)({poiId:this.poi_id,poi_id_str:this.poi_id_str,spuId:this.spu_id})}catch(i){console.error(i)}if(this._handleSendShareCoupon(),this.shareData&&this.shareData.weixin_url){var n=this.shareData.weixin_url;return/^\//.test(n)||(this.shareData.weixin_url="/".concat(n)),{title:this.shareData.desc,imageUrl:this.shareData.imgUrl,path:this.shareData.weixin_url}}var u=x,c=(0,d.default)("".concat(u,"/package/goods-details/goods-details"),{spu_id:this.spu_id,sku_id:this.sku_id,poi_id:this.poi_id,poi_id_str:this.poi_id_str,spu_tag:this.spu_tag,activity_tag:this.activity_tag,buz_type:this.buz_type,poi_status:this.poi_status,is_share:!0,price:this.data.currentPrice,from:"wxapp_food",share_activity_uuid:this.data.share_activity_uuid});return{title:this.shareData?this.shareData.desc:"美团闪购",imageUrl:this.shareData?this.shareData.imgUrl:"",path:"/pages/index/index?redirectUrl=".concat(encodeURIComponent(c),"&us=16008")}},_handleSendShareCoupon:function(){var i=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!i.data.sharegetcoupon_info.activity_id){t.next=6;break}return C({event_type:"click",val_bid:"b_waimai_2w0r84dq_mc",val_lab:{poi_id:O(i.poi_id,i.poi_id_str),spu_id:i.spu_id,custom:{activity_id:i.data.share_activity_uuid||null}}}),t.next=5,i.goodsDetailsApi.toSendShareCoupon({sharerToken:i.data.sharegetcoupon_info.sharerToken,sharerUserId:i.data.sharegetcoupon_info.sharerUserId});case 5:i.data.merChantToolInfo&&i.data.merChantToolInfo.activityFlag||i.toast({message:"分享成功，红包已到手~"});case 6:t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),e,null,[[0,8]])})))()},goToActivity:function(){R({url:"/pages/web-view/web-view?us=".concat(this.data.team_like_act_info.utm_source,"&ucp=").concat(this.data.team_like_act_info.utm_compaign,"&uct=0&webviewUrl=").concat(encodeURIComponent(this.data.team_like_act_info.scheme_url))})},shareButtonTapped:function(){var i=this.data.showModule;i&&i.shareFriendsShow&&this.setData({isShowShareModal:!0});var t={activity_type:2,sku_id:this.sku_id,share_price:this.data.currentPrice,activity_id:this.data.share_activity_uuid||null,template_type:this.data.share_activity_uuid?2:1};if(this.data.merChantToolInfo&&this.data.merChantToolInfo.activityFlag){var e=this.data.merChantToolInfo,a=e.activityId,o=e.batchId;o&&(t.activity_type=1,t.batch_id=o,t.activity_id=a)}C({event_type:"click",val_bid:"b_waimai_acsqglo2_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:t}})},shopImgError:function(){this.setData({"shopData.pic_url":I})},onHide:function(){this.closeGuide()},onUnload:function(){},closeGuide:function(){this.setData({isShowGuide:!1})},showGuide:function(){var i=this;setTimeout((function(){i.setData({isShowGuide:!0})}),3e3)},onClickActivityBanner:function(){C({event_type:"click",val_bid:"b_waimai_ywuoezel_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{activity_id:this.data.share_activity_uuid||null}}}),this.setData({"activityBanner.show":!0})},onCloseActivityBanner:function(){this.setData({"activityBanner.show":!1})},onLocationOpen:function(){this.updatePoiData()},onGetFormId:function(i){this.data.share_token&&this.bindShareToken(i)},bindShareToken:function(i){var t=this.data.share_token;if(h.Storage.setStorage("wx_form_id",i.detail.formId,!0),this.data.hasLogin){var e=function(i){(0,_.shareBind)(i).then((function(){h.Storage.setStorage("sharer_token",null),h.Storage.setStorage("wx_form_id",null)})).catch((function(){h.Storage.setStorage("sharer_token",t,!0)}))};(0,h.getWxUserInfo)().then((function(a){var o=a||{};e({share_token:t,wx_form_id:i.detail.formId,nickName:o.nickName?o.nickName:""})})).catch((function(){e({share_token:t,wx_form_id:i.detail.formId})}))}},afterLoginBind:function(){var i=this;h.eventBus.on("user:login",(function(){var t=i.data.share_token;t&&h.Storage.getStorage("wx_form_id").then((function(i){(0,_.shareBind)({share_token:t,wx_form_id:i})}))}))},_navigateToLogin:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;(0,h.Login)({type:t,afterLoginAction:i,login_entry:1})},onCartUpdate:function(i){var t=i.detail,e=t.countMap,a=void 0===e?{}:e,s=t.productList,r=t.skuCountMap,n=(this.data||{}).modalFood,d=n||{},_=d.activeSku,u=void 0===_?0:_,p=d.activeAttrs,c=void 0===p?[]:p;(s||[]).forEach((function(i){var t=i.count,e=i.attrs,a=i.sku_id,s=e.map((function(i){return i.id})),r=c.map((function(i){return i.id})),d=(0,o.arraysEqualIgnoreOrder)(s,r);a===u&&d&&(n.activeCount=t)})),this.setData({cart:s,cartCountMap:a,skuCountMap:r,modalFood:n})},onLoopImageChange:function(i){var t=i.detail;this.setData({currentImageIndex:t})},lxViewHeadTab:function(){C({event_type:"view",val_bid:"b_waimai_2e1vwrhg_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id}})},lxClickHeadTab:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";C({event_type:"click",val_bid:"b_waimai_2e1vwrhg_mc",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id,custom:{toututab_type:i}}})},lxViewExplainPage:function(){C({event_type:"view",val_bid:"b_waimai_w5aci1je_mv",val_lab:{poi_id:O(this.poi_id,this.poi_id_str),spu_id:this.spu_id}})},handleNavBackClick:function(){2===getCurrentPages().length&&this.is_share&&g.default.getAB("mp_exop_1")?R({url:"/sub-trade/restaurant/restaurant?poi_id=".concat(this.poi_id,"&poi_id_str=").concat(this.poi_id_str,"&is_share=").concat(this.is_share)}):wx.navigateBack()},handleSetStatusBarAndNavHeight:function(i){var t=(i.detail||{}).height;this.setData({statbarAndNavHeight:t||100})}},B),E);(0,h.InitPage)(A((0,l.default)(H),L((function(i){var t=i.user.token,e=i.showModule,a=i.poi;return{poi_id:a.id,poi_id_str:a.poi_id_str,poiData:a.data,hasLogin:Boolean(t),showModule:e}}),(function(i){return{setPoiID:function(t,e){i((0,v.setid)({id:t,poi_id_str:e}))},setPoiCoupons:function(t){i((0,v.setPoiCoupons)({data:{coupons:t}}))},loadedPoiData:function(t){i((0,v.loaded)({data:t}))},searchProducts:function(t){i((0,v.searchProducts)({data:t}))},coverProducts:function(t){i((0,v.coverProducts)({data:t}))}}})),G,b.submitForPage,U,F,M));
},{isPage:true,isComponent:true,currentFile:'package/goods-details-dynamic/goods-details.js'});require("package/goods-details-dynamic/goods-details.js");$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./package/goods-details-dynamic/goods-details-images/goods-details-images.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/goods-details-images/goods-details-images.wxml'] = [$gwx1_XC_16, './package/goods-details-dynamic/goods-details-images/goods-details-images.wxml'];else __wxAppCode__['package/goods-details-dynamic/goods-details-images/goods-details-images.wxml'] = $gwx1_XC_16( './package/goods-details-dynamic/goods-details-images/goods-details-images.wxml' );
	;__wxRoute = "package/goods-details-dynamic/goods-details-images/goods-details-images";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/goods-details-images/goods-details-images.js";define("package/goods-details-dynamic/goods-details-images/goods-details-images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{images:{type:Array,value:[]}},created:function(){this.observer=[]},ready:function(){var e=this;this.createIntersectionObserver&&this.data.images&&this.data.images.length&&this.data.images.forEach((function(r,t){e.observer[t]=e.createIntersectionObserver(),e.observer[t].relativeToViewport().observe(".observer".concat(t),(function(){e.triggerEvent("onDetailsImagesShow",{index:t}),e.observer[t].disconnect()}))}))}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/goods-details-images/goods-details-images.js'});require("package/goods-details-dynamic/goods-details-images/goods-details-images.js");$gwx1_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_17 || [];
function gz$gwx1_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_17=true;
var x=['./package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.wxml'] = [$gwx1_XC_17, './package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.wxml'];else __wxAppCode__['package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.wxml'] = $gwx1_XC_17( './package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.wxml' );
	;__wxRoute = "package/goods-details-dynamic/goods-properties-drug/goods-properties-drug";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.js";define("package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{drugProps:{type:Array,value:[]},isPrescription:{type:Boolean,value:!1}},data:{title:"用药提示"},ready:function(){var e=this;this.createIntersectionObserver&&(this.observer=this.createIntersectionObserver(),this.observer.relativeToViewport().observe(".goods-properties-container",(function(){e.triggerEvent("onDrugPropsShow"),e.observer.disconnect()})))}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.js'});require("package/goods-details-dynamic/goods-properties-drug/goods-properties-drug.js");$gwx1_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_18 || [];
function gz$gwx1_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_18=true;
var x=['./package/goods-details-dynamic/goods-properties/goods-properties.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/goods-properties/goods-properties.wxml'] = [$gwx1_XC_18, './package/goods-details-dynamic/goods-properties/goods-properties.wxml'];else __wxAppCode__['package/goods-details-dynamic/goods-properties/goods-properties.wxml'] = $gwx1_XC_18( './package/goods-details-dynamic/goods-properties/goods-properties.wxml' );
	;__wxRoute = "package/goods-details-dynamic/goods-properties/goods-properties";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/goods-properties/goods-properties.js";define("package/goods-details-dynamic/goods-properties/goods-properties.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{goodsProps:{type:Array,value:[]},goodsDescribe:{type:String,value:""}},ready:function(){var e=this;this.createIntersectionObserver&&(this.observer=this.createIntersectionObserver(),this.observer.relativeToViewport().observe(".goods-properties-container",(function(){e.triggerEvent("onGoodsPropsShow"),e.observer.disconnect()})))}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/goods-properties/goods-properties.js'});require("package/goods-details-dynamic/goods-properties/goods-properties.js");$gwx1_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_19 || [];
function gz$gwx1_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'sum']],[1,1]],[[2,'!'],[[7],[3,'hideCounter']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_19=true;
var x=['./package/goods-details-dynamic/loop-images/loop-images.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_19_1()
var oVK=_v()
_(r,oVK)
if(_oz(z,0,e,s,gg)){oVK.wxVkey=1
}
oVK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/loop-images/loop-images.wxml'] = [$gwx1_XC_19, './package/goods-details-dynamic/loop-images/loop-images.wxml'];else __wxAppCode__['package/goods-details-dynamic/loop-images/loop-images.wxml'] = $gwx1_XC_19( './package/goods-details-dynamic/loop-images/loop-images.wxml' );
	;__wxRoute = "package/goods-details-dynamic/loop-images/loop-images";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/loop-images/loop-images.js";define("package/goods-details-dynamic/loop-images/loop-images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{images:{type:Array,value:[],observer:function(e){var r=this;this.setData({sum:e.length}),e&&e.length&&this.createIntersectionObserver&&(this.observer=[],setTimeout((function(){e.forEach((function(e,t){r.observer[t]=r.createIntersectionObserver(),r.observer[t].relativeToViewport().observe(".observer".concat(t),(function(){r.triggerEvent("onLoopImagesShow",{index:t}),r.observer[t]&&r.observer[t].disconnect()}))}))}),0))}},hideCounter:{type:Boolean,value:!1}},data:{current:1,sum:0,showProductTab:!0},ready:function(){},methods:{onImageChange:function(e){var r=e.detail.current;this.setData({current:r+1}),this.triggerEvent("loopImageChange",r+1)}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/loop-images/loop-images.js'});require("package/goods-details-dynamic/loop-images/loop-images.js");$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'] = [$gwx1_XC_20, './package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'];else __wxAppCode__['package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'] = $gwx1_XC_20( './package/goods-details-dynamic/price-description-pop/price-description-pop.wxml' );
	;__wxRoute = "package/goods-details-dynamic/price-description-pop/price-description-pop";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/price-description-pop/price-description-pop.js";define("package/goods-details-dynamic/price-description-pop/price-description-pop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({data:{markOffDescription:"划线价为参考价，并非原价或线下实体门店销售价。该划线价坑是商品（含服务）的网络零售指导价、品牌供应商提供的正品零售价（如厂商指导价、建议零售价等）或该商品在美团闪购平台上增加展示过的销售价等，由于地区、时间的差异性和市场行情波动，零售指导价、销售价等可能会与您购物时展示的不一致，该价格仅供您参考",unMarkOffDescription:"未划线价是当前商品或服务在美团闪购平台的销售价（不含包装费价格），是您最终决定是否购买商品的依据。",notice:"*此说明仅当出现价格比较时有效，若商家单独对划线价格进行说明的，以商家的表述为准。"},properties:{show:{type:Boolean,value:!1,observer:function(e,o){e!==o&&this.setData({show:e})}},priceDescription:Object},methods:{preventTouchMove:function(){},onClickClose:function(){this.triggerEvent("clickPricePopClose")}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/price-description-pop/price-description-pop.js'});require("package/goods-details-dynamic/price-description-pop/price-description-pop.js");$gwx1_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_21 || [];
function gz$gwx1_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_21=true;
var x=['./package/goods-details-dynamic/price-description/price-description.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/price-description/price-description.wxml'] = [$gwx1_XC_21, './package/goods-details-dynamic/price-description/price-description.wxml'];else __wxAppCode__['package/goods-details-dynamic/price-description/price-description.wxml'] = $gwx1_XC_21( './package/goods-details-dynamic/price-description/price-description.wxml' );
	;__wxRoute = "package/goods-details-dynamic/price-description/price-description";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/price-description/price-description.js";define("package/goods-details-dynamic/price-description/price-description.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({data:{label:"价格说明",popShow:!1},methods:{onClickPriceDescription:function(){this.triggerEvent("clickPrice")}}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/price-description/price-description.js'});require("package/goods-details-dynamic/price-description/price-description.js");$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./package/goods-details/goods-details.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details/goods-details.wxml'] = [$gwx1_XC_22, './package/goods-details/goods-details.wxml'];else __wxAppCode__['package/goods-details/goods-details.wxml'] = $gwx1_XC_22( './package/goods-details/goods-details.wxml' );
	;__wxRoute = "package/goods-details/goods-details";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details/goods-details.js";define("package/goods-details/goods-details.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../adapter/index.js"),t=require("../../utils/param.js"),a=e.wxAPI.redirectTo,i={autoGoNew:function(e){a({url:"/package/goods-details-dynamic/goods-details?".concat((0,t.setQueryString)(e))})},onLoad:function(e){this.autoGoNew(e)}};(0,e.InitPage)(i);
},{isPage:true,isComponent:true,currentFile:'package/goods-details/goods-details.js'});require("package/goods-details/goods-details.js");$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-content'])
Z([a,[3,'width:'],[[7],[3,'menuLeft']],[3,'px;']])
Z([[7],[3,'showBack']])
Z([[7],[3,'showMiddleIcon']])
Z([[7],[3,'title']])
Z([[7],[3,'showlightning']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./package/nav-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var c1K=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o2K=_v()
_(c1K,o2K)
if(_oz(z,2,e,s,gg)){o2K.wxVkey=1
}
var l3K=_v()
_(c1K,l3K)
if(_oz(z,3,e,s,gg)){l3K.wxVkey=1
}
var a4K=_v()
_(c1K,a4K)
if(_oz(z,4,e,s,gg)){a4K.wxVkey=1
}
var t5K=_v()
_(c1K,t5K)
if(_oz(z,5,e,s,gg)){t5K.wxVkey=1
}
var e6K=_n('slot')
_rz(z,e6K,'name',6,e,s,gg)
_(c1K,e6K)
o2K.wxXCkey=1
l3K.wxXCkey=1
a4K.wxXCkey=1
t5K.wxXCkey=1
_(r,c1K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/nav-bar/index.wxml'] = [$gwx1_XC_23, './package/nav-bar/index.wxml'];else __wxAppCode__['package/nav-bar/index.wxml'] = $gwx1_XC_23( './package/nav-bar/index.wxml' );
	;__wxRoute = "package/nav-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/nav-bar/index.js";define("package/nav-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../npm/@sgfe/sg-replace-comp/index.js").component({options:{multipleSlots:!0},properties:{showlightning:{type:Boolean,value:!1},title:{type:String,value:""},titlePlace:{type:String,value:""},titleStyle:{type:String,value:""},showBack:{type:Boolean,value:!1},backIcon:{type:String,value:""},navStyle:{type:String,value:""},backgroundColorOpen:{type:Boolean,value:!1},showMiddleIcon:{type:Boolean,value:!1},middleIcon:{type:String,value:""},middleIconStyle:{type:String,value:""}},data:{navHeight:44,status:20,menuLeft:0},lifetimes:{attached:function(){this.setNavSize()}},methods:{setNavSize:function(){var t=this,e=wx.getSystemInfoSync(),n=e.statusBarHeight,a=e.system,i=e.screenWidth,o=(wx.getMenuButtonBoundingClientRect()||{}).left,l=a.indexOf("iOS")>-1?44:48,s=Math.floor(2*i/3),u=this.data.showBack?36:0,c=Math.floor(Math.max(s,o||0)-u);this.setData({navHeight:l||44,status:n||20,menuLeft:c},(function(){t.triggerEvent("onNavbarHeightConfirm",{height:l+n})}))},onBack:function(){this.triggerEvent("navBackClick"),wx.navigateBack({fail:function(){wx.switchTab({url:"/pages/index/index"})}})}}});
},{isPage:false,isComponent:true,currentFile:'package/nav-bar/index.js'});require("package/nav-bar/index.js");$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shareIcon']])
Z([[2,'||'],[[7],[3,'_isShow']],[[2,'!'],[[7],[3,'hasShow']]]])
Z([3,'closePacket'])
Z([3,'startFriendHelp'])
Z([3,'toShare'])
Z([3,'sgwx'])
Z([[7],[3,'activityPopData']])
Z([3,'wx_sg_orderInfo'])
Z([3,'mach-height'])
Z([3,'supermarket-shopping-spell-luck-red-packet-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./package/order-info/components/activity-pop/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var o8K=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var x9K=_v()
_(r,x9K)
if(_oz(z,0,e,s,gg)){x9K.wxVkey=1
var o0K=_v()
_(x9K,o0K)
if(_oz(z,1,e,s,gg)){o0K.wxVkey=1
var fAL=_mz(z,'mach-custom-container',['bind:close',2,'bind:startFriendHelp',1,'bind:toShare',2,'biz',3,'machData',4,'moduleId',5,'myClass',6,'templateId',7],[],e,s,gg)
_(o0K,fAL)
}
o0K.wxXCkey=1
o0K.wxXCkey=3
}
x9K.wxXCkey=1
x9K.wxXCkey=3
o8K.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/components/activity-pop/index.wxml'] = [$gwx1_XC_24, './package/order-info/components/activity-pop/index.wxml'];else __wxAppCode__['package/order-info/components/activity-pop/index.wxml'] = $gwx1_XC_24( './package/order-info/components/activity-pop/index.wxml' );
	;__wxRoute = "package/order-info/components/activity-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/order-info/components/activity-pop/index.js";define("package/order-info/components/activity-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../adapter/index.js"),r=t(require("../../../../pages/component_base_mix.js")),s=t(require("../../../../utils/mix.js")),n=require("../../constant.js"),o=require("../../../../api/index.js"),c=require("../../../../utils/param.js"),u=i.wxAPI.navigateTo,h=require("../../../../api/analytics.js").event,d={properties:{activityPopData:{type:Object,value:{}},viewId:{type:String,value:""}},data:{hasShow:!0,_isShow:!1},pageLifetimes:{show:function(){if(this.shareTime){var t=Math.floor((new Date).valueOf()/1e3)-this.shareTime;this.shareTime=null,isNaN(t)||(t>=2?this.toast({message:"分享成功，点击分享链接即可领取红包"}):this.toast({message:"需要分享给好友一起领取～"}))}},hide:function(){this.isClickShareButton&&(this.shareTime=Math.floor((new Date).valueOf()/1e3)),this.isClickShareButton=!1}},ready:function(){this.readyEvent()},methods:{toShare:function(){this.isClickShareButton=!0},startFriendHelp:function(){var t=this;return a(e().mark((function a(){var r,s,n,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.onStart){e.next=2;break}return e.abrupt("return");case 2:return t.onStart=!0,r=t.activityInfo.inner_url,e.prev=4,e.next=7,i.Jsguard.getFinger();case 7:if(e.t0=e.sent,e.t0){e.next=10;break}e.t0="";case 10:return s=e.t0,n=(0,c.getQueryString)(r,"activityUuid"),h=(0,c.getQueryString)(r,"channel_id"),e.next=15,(0,o.startModule)({activityUuid:n,fingerprint:s,channel_id:h});case 15:u({url:"".concat(r,"&from=shareSuccess")}),e.next=21;break;case 18:e.prev=18,e.t1=e.catch(4),u({url:r});case 21:t.onStart=!1;case 22:case"end":return e.stop()}}),a,null,[[4,18]])})))()},readyEvent:function(){try{this.activityInfo=this.data.activityPopData.pos_datas[0].pos_data,this.logData=this.activityInfo.log_data;var t=i.Storage.getStorageSync(n.ORDER_ID_LIST)||"",e=!0;-1===t.indexOf(this.data.viewId)&&(t+=t?",".concat(this.data.viewId):"".concat(this.data.viewId),e=!1),this.setData({hasShow:e,shareIcon:this.activityInfo.share_icon}),this.reportData("view","b_waimai_xvhyjhee_mv"),i.Storage.setStorage(n.ORDER_ID_LIST,t)}catch(t){console.log(t)}},closePacket:function(){this.setData({_isShow:!1,hasShow:!0})},openPacket:function(){var t=this.activityInfo.icon_click_url;this.reportData("click","b_waimai_xvhyjhee_mc"),t?u({url:t}):this.setData({_isShow:!0})},reportData:function(t,e){try{var a=this.activityInfo.log_data||{},i=a.activity_type,r=a.poi_id,s=a.abtest,n=a.activity_id,o=a.task_id,c=a.strategyId,u=a.order_id,d=a.order_status;h({event_type:t,val_bid:e,val_lab:{activity_type:{6:3,8:4,9:5}[i]||-999,poi_id:r||-999,order_id:u||-999,abtest:s||-999,activity_id:n||-999,order_status:d||-999,task_id:o||-999,strategyId:c||-999}})}catch(t){console.log(t)}}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,s.default)(d,r.default));
},{isPage:false,isComponent:true,currentFile:'package/order-info/components/activity-pop/index.js'});require("package/order-info/components/activity-pop/index.js");$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'drugRecommendItems']],[[6],[[7],[3,'drugRecommendItems']],[3,'length']]])
Z([3,'poiItem'])
Z([[7],[3,'drugRecommendItems']])
Z([3,'content-wrapper'])
Z([3,'deliver-left'])
Z([[6],[[6],[[7],[3,'poiItem']],[3,'poi_Info']],[3,'poiScore']])
Z([[6],[[6],[[7],[3,'poiItem']],[3,'poi_Info']],[3,'deliverTag']])
Z([3,'spuItem'])
Z([[6],[[7],[3,'poiItem']],[3,'products']])
Z([3,'onClickSpu'])
Z([3,'item-spec'])
Z([[6],[[7],[3,'spuItem']],[3,'wm_poi_id']])
Z([[6],[[6],[[7],[3,'poiItem']],[3,'poi_Info']],[3,'scheme']])
Z([[6],[[7],[3,'spuItem']],[3,'poi_id_str']])
Z(z[8])
Z([[6],[[7],[3,'poiItem']],[3,'scheme']])
Z([[6],[[7],[3,'spuItem']],[3,'sku_id']])
Z([[6],[[7],[3,'spuItem']],[3,'spu_id']])
Z([[6],[[7],[3,'spuItem']],[3,'upc_code']])
Z([3,'spu-right'])
Z([[2,'||'],[[6],[[7],[3,'spuItem']],[3,'lowPriceLabel']],[[6],[[7],[3,'spuItem']],[3,'fastLabel']]])
Z([3,'spu-kanos'])
Z([[6],[[7],[3,'spuItem']],[3,'lowPriceLabel']])
Z([[6],[[7],[3,'spuItem']],[3,'fastLabel']])
Z([[6],[[7],[3,'spuItem']],[3,'single_standard_price']])
Z([[6],[[7],[3,'poiItem']],[3,'hand_price_info']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./package/order-info/components/drug-recommend-module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var hCL=_v()
_(r,hCL)
if(_oz(z,0,e,s,gg)){hCL.wxVkey=1
var oDL=_v()
_(hCL,oDL)
var cEL=function(lGL,oFL,aHL,gg){
var eJL=_n('view')
_rz(z,eJL,'class',3,lGL,oFL,gg)
var oLL=_n('view')
_rz(z,oLL,'class',4,lGL,oFL,gg)
var xML=_v()
_(oLL,xML)
if(_oz(z,5,lGL,oFL,gg)){xML.wxVkey=1
}
var oNL=_v()
_(oLL,oNL)
if(_oz(z,6,lGL,oFL,gg)){oNL.wxVkey=1
}
xML.wxXCkey=1
oNL.wxXCkey=1
_(eJL,oLL)
var fOL=_v()
_(eJL,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_mz(z,'view',['bindtap',9,'class',1,'data-poi',2,'data-poischeme',3,'data-poistr',4,'data-products',5,'data-scheme',6,'data-sku',7,'data-spu',8,'data-upc',9],[],oRL,hQL,gg)
var aVL=_n('view')
_rz(z,aVL,'class',19,oRL,hQL,gg)
var tWL=_v()
_(aVL,tWL)
if(_oz(z,20,oRL,hQL,gg)){tWL.wxVkey=1
var bYL=_n('view')
_rz(z,bYL,'class',21,oRL,hQL,gg)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,22,oRL,hQL,gg)){oZL.wxVkey=1
}
var x1L=_v()
_(bYL,x1L)
if(_oz(z,23,oRL,hQL,gg)){x1L.wxVkey=1
}
oZL.wxXCkey=1
x1L.wxXCkey=1
_(tWL,bYL)
}
var eXL=_v()
_(aVL,eXL)
if(_oz(z,24,oRL,hQL,gg)){eXL.wxVkey=1
}
tWL.wxXCkey=1
eXL.wxXCkey=1
_(lUL,aVL)
_(cSL,lUL)
return cSL
}
fOL.wxXCkey=2
_2z(z,8,cPL,lGL,oFL,gg,fOL,'spuItem','index','')
var bKL=_v()
_(eJL,bKL)
if(_oz(z,25,lGL,oFL,gg)){bKL.wxVkey=1
}
bKL.wxXCkey=1
_(aHL,eJL)
return aHL
}
oDL.wxXCkey=2
_2z(z,2,cEL,e,s,gg,oDL,'poiItem','index','')
}
hCL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/components/drug-recommend-module/index.wxml'] = [$gwx1_XC_25, './package/order-info/components/drug-recommend-module/index.wxml'];else __wxAppCode__['package/order-info/components/drug-recommend-module/index.wxml'] = $gwx1_XC_25( './package/order-info/components/drug-recommend-module/index.wxml' );
	;__wxRoute = "package/order-info/components/drug-recommend-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/order-info/components/drug-recommend-module/index.js";define("package/order-info/components/drug-recommend-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=e(require("../../../../pages/component_base_mix.js")),t=e(require("../../../../utils/mix.js")),o=require("./get-labels.js"),n={properties:{drugRecommendItems:{type:Array,value:[],observer:function(e){this._handleKanoLabels(e),this.setData({drugRecommendItems:e})}}},data:{drugRecommendItems:[]},methods:{onClickPoi:function(e){var r=e.currentTarget.dataset;this.triggerEvent("drugJumpRecommend",Object.assign({sourceType:"drug_recommend_poi"},r))},onClickSpu:function(e){var r=e.currentTarget.dataset;this.triggerEvent("drugJumpRecommend",Object.assign({sourceType:"drug_recommend_spu"},r))},onClickMore:function(e){var r=e.currentTarget.dataset;this.triggerEvent("showDrugMore",Object.assign({sourceType:"drug_recommend_more"},r))},onClickBuyNow:function(e){var r=e.currentTarget.dataset;this.triggerEvent("drugJumpRecommend",Object.assign({sourceType:"drug_recommend_buy_now"},r))},_handleKanoLabels:function(e){try{e.length&&e.forEach((function(e){var r=(e.poi_Info||{}).kano_poi_label;if(r){var t=r.poi_name_below,n=void 0===t?[]:t,a=r.delivery_type_tag,i=void 0===a?[]:a;e.poi_Info.poiScore=(0,o._getDrugLabelText)(n[0]),e.poi_Info.deliverTag=(0,o._getDrugLabelText)(i[0])}var u=e.products,s=void 0===u?[]:u;s.length&&s.forEach((function(r,t){var n=(r.kano_spu_label||{}).durg_similar_icon_left_down;(n||[]).length&&(0,o._setDrugLabels)(n,e,"recommend",t)}))}))}catch(e){console.error(e)}}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(n,r.default));
},{isPage:false,isComponent:true,currentFile:'package/order-info/components/drug-recommend-module/index.js'});require("package/order-info/components/drug-recommend-module/index.js");$gwx1_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_26 || [];
function gz$gwx1_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'page-container fst-root'])
Z([[7],[3,'isShowGuide']])
Z([3,'closeGuide'])
Z([3,'orderDetial'])
Z([1,1])
Z([3,'order-detail-scroll'])
Z([3,'1'])
Z([[6],[[7],[3,'medical_refund_remind_model']],[3,'desc']])
Z([[6],[[7],[3,'medical_refund_remind_model']],[3,'link_desc']])
Z([[7],[3,'attention_desc']])
Z([[7],[3,'showLogisticsInfo']])
Z([3,'clickLogisticsPhone'])
Z([[7],[3,'order_common_info']])
Z([[7],[3,'order_operate_area']])
Z([[2,'=='],[[7],[3,'showMap']],[1,1]])
Z([3,'goToDrugMessageBehind'])
Z([3,'drugwx'])
Z([[7],[3,'drugMessageData']])
Z([3,'wx_drug_orderInfo'])
Z([3,'mach_shangou-supermarket-dsupermarket-drug-consult-style-1'])
Z([3,'info-box-no-overflow'])
Z([3,'loadHistoryStatus'])
Z([3,'fst_desc'])
Z([[2,'&&'],[[7],[3,'order_status_desc']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'order_status_desc']],[3,'hideStatusHistory']],[[2,'==='],[[7],[3,'biz_line']],[1,'health']]]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSelfDeliveryType']]],[[2,'!=='],[[6],[[7],[3,'order_operate_area']],[3,'snd_desc']],[1,'']]])
Z([[2,'&&'],[[7],[3,'self_delivery_area']],[[7],[3,'poi_confirm_order']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isSelfSend']]],[[2,'!'],[[7],[3,'isSelfDeliveryType']]]],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'order_operate_area']],[3,'logistics_info']],[3,'showLogisticsDesc']],[[2,'=='],[[6],[[7],[3,'statusData']],[3,'order_status']],[1,4]]],[[2,'=='],[[6],[[7],[3,'statusData']],[3,'order_status']],[1,6]]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSelfSend']]],[[2,'=='],[[6],[[6],[[7],[3,'order_status_desc']],[3,'time_detail']],[3,'type']],[1,1]]])
Z([[2,'&&'],[[7],[3,'isSelfSend']],[[7],[3,'fstDesc']]])
Z([[2,'&&'],[[6],[[7],[3,'privacy']],[3,'usingPrivacy']],[[6],[[7],[3,'privacy_phone_info']],[3,'desc']]])
Z(z[26])
Z([[2,'&&'],[[6],[[7],[3,'order_operate_area']],[3,'sign_code']],[[6],[[6],[[7],[3,'order_operate_area']],[3,'sign_code']],[3,'code']]])
Z([[6],[[7],[3,'order_operate_area']],[3,'sign_code']])
Z([[7],[3,'view_id']])
Z([[2,'<='],[[6],[[6],[[7],[3,'order_operate_area']],[3,'button_list']],[3,'length']],[1,3]])
Z([3,'operate_area_button_bar'])
Z([[6],[[7],[3,'order_operate_area']],[3,'button_list']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'biz_line']],[1,'health']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2040]]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2023]]],[[2,'!'],[[2,'&&'],[[7],[3,'isWeb']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2042]],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2012]]]]]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'biz_line']],[1,'health']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2023]]],[[2,'!'],[[2,'&&'],[[7],[3,'isWeb']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2042]],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2012]]]]]]])
Z([3,'click_operate_area_button'])
Z([a,[3,'operate_area_button '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'highlight']],[1,1]],[1,'highlight'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'action']])
Z([[6],[[7],[3,'item']],[3,'click_url']])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[6],[[7],[3,'item']],[3,'sub_title']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'icon_url']])
Z([[6],[[7],[3,'doctorAction']],[3,'action_content']])
Z([[2,'>'],[[6],[[6],[[7],[3,'order_operate_area']],[3,'button_list']],[3,'length']],[1,3]])
Z(z[36])
Z([3,'close'])
Z([[6],[[7],[3,'order_operate_area']],[3,'show_button_list']])
Z(z[38])
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'biz_line']],[1,'health']],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2040]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2023]]],[[2,'!'],[[2,'&&'],[[7],[3,'isWeb']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2042]],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2012]]]]]]],[[2,'&&'],[[2,'==='],[[7],[3,'biz_line']],[1,'health']],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2023]],[[2,'!'],[[2,'&&'],[[7],[3,'isWeb']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2042]],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,2012]]]]]]]])
Z(z[40])
Z([a,z[41][1],z[41][2]])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[46])
Z(z[47])
Z([3,'clickMoreButton'])
Z([3,'operate_area_button operate_area_button_more'])
Z([[7],[3,'showMoreButton']])
Z([[6],[[7],[3,'order_operate_area']],[3,'more_button_list']])
Z(z[38])
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'biz_line']],[1,'health']],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2040]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2025]]]],[[2,'&&'],[[2,'==='],[[7],[3,'biz_line']],[1,'health']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,2025]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'rider_info']],[[6],[[7],[3,'rider_info']],[3,'rider_name']]],[[2,'!'],[[6],[[7],[3,'rider_info']],[3,'isExpress']]]])
Z([3,'rider_info_bar'])
Z([3,'rider_info_txt'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'rider_info']],[3,'rider_score']],[1,0]],[[2,'>'],[[6],[[7],[3,'rider_info']],[3,'rider_score']],[1,0]]],[1,''],[1,'transform: translateY(-10px);']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'rider_info']],[3,'rider_score']],[1,0]],[[2,'>'],[[6],[[7],[3,'rider_info']],[3,'rider_score']],[1,0]]])
Z([3,'order-info'])
Z([[6],[[7],[3,'rider_info']],[3,'rider_score']])
Z(z[72])
Z([[6],[[7],[3,'rider_info']],[3,'resources']])
Z(z[38])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,7]])
Z([[2,'!'],[[2,'!'],[[7],[3,'refund_area']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'refund_area']]]],[[2,'==='],[[6],[[7],[3,'refund_area']],[3,'area_show_pattern']],[1,1]]],[[2,'==='],[[7],[3,'biz_line']],[1,'health']]])
Z([3,'onClick_refund_process'])
Z([3,'medicine-refund-area-bar'])
Z([[6],[[7],[3,'refund_area']],[3,'url']])
Z([3,'medicine-refund-area-top'])
Z([3,'medicine-refund-area-title-subtitle'])
Z([[2,'&&'],[[6],[[7],[3,'refund_area']],[3,'title']],[[6],[[6],[[7],[3,'refund_area']],[3,'title']],[3,'length']]])
Z([[6],[[7],[3,'refund_area']],[3,'medical_special_desc']])
Z([[2,'&&'],[[6],[[7],[3,'refund_area']],[3,'refund_progress']],[[6],[[6],[[7],[3,'refund_area']],[3,'refund_progress']],[3,'length']]])
Z([[6],[[7],[3,'refund_area']],[3,'refund_desc']])
Z(z[79])
Z(z[81])
Z([3,'refund_area_bar rider_info_bar'])
Z(z[83])
Z(z[87])
Z(z[89])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'poi_confirm_order']],[[7],[3,'self_delivery_area']]],[[6],[[7],[3,'self_delivery_area']],[3,'tip']]])
Z([[7],[3,'showDrugRecomModule']])
Z([3,'handleDrugJumpRecommend'])
Z([3,'handleShowDrugMore'])
Z([[7],[3,'drugRecommendItems']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'attention_info']],[[6],[[7],[3,'attention_info']],[3,'desc']]],[[2,'!'],[[6],[[7],[3,'medical_refund_remind_model']],[3,'desc']]]])
Z([3,'detail-list'])
Z([3,'onClickShop'])
Z([[2,'!'],[[7],[3,'isUnifyPriceExp']]])
Z([3,'food-list'])
Z([[7],[3,'foodListCopy']])
Z(z[38])
Z([3,'onClickFoodToShop'])
Z(z[38])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'food-list-item'])
Z([3,'food-list-info-box'])
Z(z[47])
Z([[7],[3,'isUnifyPriceExp']])
Z([3,'unify-detail-box'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'attrInfo']],[[6],[[6],[[7],[3,'item']],[3,'attrInfo']],[3,'length']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'attrInfo']])
Z(z[118])
Z([3,'food-list-price-box'])
Z(z[115])
Z([3,'unify-price-box'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'sub_total']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'sub_total']],[[6],[[7],[3,'item']],[3,'sub_price_total']]]])
Z([3,'#FF3C26'])
Z([1,22])
Z([3,'bold'])
Z([1,32])
Z([[6],[[7],[3,'item']],[3,'sub_total']])
Z([3,'#BCBCBD'])
Z([1,20])
Z([[6],[[7],[3,'item']],[3,'sub_price_total']])
Z([3,'line-through'])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[128])
Z(z[132])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'original_price']],[[6],[[7],[3,'item']],[3,'price']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'coupon_info']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'coupon_info']],[3,'status']],[1,1]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'coupon_info']],[3,'jump_text']],[[6],[[6],[[7],[3,'item']],[3,'coupon_info']],[3,'jump_url']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'coupon_info']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'coupon_info']],[3,'status']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'detailOrderInfo']],[3,'foodlist']],[[2,'>'],[[6],[[6],[[7],[3,'detailOrderInfo']],[3,'foodlist']],[3,'length']],[1,3]]])
Z([3,'fee-list'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'special_ap_fee']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'biz_line']],[1,'health']]])
Z([3,'onClickInquiryTicket'])
Z([3,'main,sub_meituan,sub_waimai'])
Z([[7],[3,'special_ap_fee']])
Z(z[115])
Z([3,'fee-list-item'])
Z([3,'justify-content: space-between;'])
Z([[2,'?:'],[[6],[[7],[3,'detailOrderInfo']],[3,'_show_fee_rule_modal']],[1,'onPackFeeRuleClick'],[1,'']])
Z([3,'unify-fee-name-box'])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'_show_fee_rule_modal']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'detailOrderInfo']],[3,'box_total_price']],[[6],[[7],[3,'detailOrderInfo']],[3,'real_box_total_price']]],[[2,'>'],[[6],[[7],[3,'detailOrderInfo']],[3,'box_total_price']],[1,0]]])
Z([[2,'!'],[[6],[[7],[3,'detailOrderInfo']],[3,'isSGPoi']]])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'box_total_price']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'packing_bag_fee']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'_packing_total']])
Z([[2,'?:'],[[6],[[7],[3,'detailOrderInfo']],[3,'_show_fee_rule_modal']],[1,'onPackFeeRuleClick'],[1,'']])
Z(z[154])
Z(z[150])
Z(z[115])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'detailOrderInfo']],[3,'shipping_fee']],[[6],[[7],[3,'detailOrderInfo']],[3,'real_shipping_fee']]],[[2,'>'],[[6],[[7],[3,'detailOrderInfo']],[3,'shipping_fee']],[1,0]]])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'ap_fee']])
Z(z[38])
Z([[2,'&&'],[[6],[[7],[3,'detailOrderInfo']],[3,'ap_fee']],[[6],[[6],[[7],[3,'detailOrderInfo']],[3,'ap_fee']],[3,'length']]])
Z([[6],[[6],[[7],[3,'detailOrderInfo']],[3,'discounts']],[3,'length']])
Z(z[168])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'discounts']])
Z(z[38])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'discount-dtl ellipsis'])
Z(z[47])
Z([[6],[[7],[3,'item']],[3,'discounts_desc_scheme']])
Z([3,'total-price'])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'_discountPrice']])
Z([[2,'&&'],[[6],[[7],[3,'detailOrderInfo']],[3,'_discountPrice']],[[6],[[7],[3,'detailOrderInfo']],[3,'first_discount_text']]])
Z([[2,'&&'],[[6],[[7],[3,'detailOrderInfo']],[3,'first_discount_text']],[[6],[[6],[[7],[3,'detailOrderInfo']],[3,'first_discount_text']],[3,'length']]])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'medical_insurance_pay_info']])
Z([[7],[3,'showAfterPayAreaStyle']])
Z([3,'after-pay-container'])
Z([3,'after-pay-icon-container'])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'after_pay_method_icon']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'after_pay_method_tips']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'after_pay_tips']])
Z([[2,'>'],[[6],[[7],[3,'phone_list']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'phone_list']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'showMtImEntrance']]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'phone_list']],[3,'length']],[1,0]],[[7],[3,'showMtImEntrance']]])
Z([3,'checkPrescriptionInfo'])
Z(z[17])
Z([[7],[3,'rpInfoMach']])
Z(z[19])
Z(z[147])
Z([3,'margin: 20rpx'])
Z([3,'mach_shangou-supermarket-order-detail-inquiry-style-1'])
Z([3,'info-box'])
Z([[2,'!'],[[7],[3,'isSelfDeliveryType']]])
Z([[6],[[7],[3,'rider_info']],[3,'isExpress']])
Z([[6],[[6],[[7],[3,'rider_info']],[3,'self_logistics_platform']],[3,'number_valid']])
Z([[2,'||'],[[6],[[6],[[7],[3,'detailOrderInfo']],[3,'mt_delivery_info']],[3,'mt_delivery_tip']],[[6],[[7],[3,'detailOrderInfo']],[3,'app_delivery_tip']]])
Z([[2,'==='],[[6],[[7],[3,'detailOrderInfo']],[3,'delivery_type']],[1,1]])
Z([[7],[3,'isSelfDeliveryType']])
Z(z[102])
Z([[7],[3,'canUseClipbord']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'caution']])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'diners_description']])
Z([[7],[3,'historyShow']])
Z([[10],[[7],[3,'privacy']]])
Z([3,'privacy_protection'])
Z([[9],[[8],'picker',[[7],[3,'discountsDescScheme']]],[[8],'pickerShow',[[7],[3,'pickerShow']]]])
Z([3,'empty-picker'])
Z([[7],[3,'isShowFeeRule']])
Z([3,'onCloseFeeRule'])
Z([[6],[[7],[3,'detailOrderInfo']],[3,'total_box_price']])
Z([[6],[[6],[[7],[3,'detailOrderInfo']],[3,'total_box_price']],[3,'box_price_items']])
Z([3,'order'])
Z([1,true])
Z([3,'closeDrugRecommendMore'])
Z(z[147])
Z([[7],[3,'showDrugRecommendMore']])
Z([3,'body'])
Z([[8],'recommendMoreCards',[[7],[3,'recommendMoreCards']]])
Z([3,'drug-recommend-more'])
Z([[7],[3,'betaMemberModalData']])
Z([3,'closeHealthMemberModal'])
Z([3,'jumpToBetaFromModal'])
Z([3,'lxHealthMemberModalView'])
Z(z[225])
Z(z[147])
Z([3,'comfirmAddressModify'])
Z([3,'closeAddressModify'])
Z([3,'http://p0.meituan.net/150.1000.100/tuling/7cebb82f27179e377baaf05be3149cbc511.png.webp'])
Z([3,'改订单信息'])
Z([3,'取消订单并退款'])
Z(z[147])
Z([[7],[3,'showAddressModify']])
Z([3,'取消订单'])
Z(z[237])
Z([[7],[3,'showActivityPop']])
Z([[7],[3,'activityPopData']])
Z(z[147])
Z(z[34])
Z([[7],[3,'showNormalPayModal']])
Z([3,'tapCancelHandler'])
Z([3,'useNormalPay'])
Z([[7],[3,'cancelCopywriting']])
Z([[7],[3,'confirmCopywriting']])
Z([[7],[3,'subTitle']])
Z([[7],[3,'title']])
Z([[2,'&&'],[[7],[3,'drugOrderPayBatchInfo']],[[7],[3,'drugShowSplitOrderDialog']]])
Z([3,'drugCancelOrderFromSplitOrderDialog'])
Z([3,'drugPayOrderFromSplitOrderDialog'])
Z([3,'onDrugSplitOrderDialogClose'])
Z([[7],[3,'drugSplitDialogType']])
Z([[7],[3,'drugOrderPayBatchInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_26=true;
var x=['./package/order-info/order-info.wxml','../../pages/base-template.wxml','../privacy_protection/privacy_protection.wxml','./empty-picker.wxml','./share-activity/invitation-popup.wxml','./drug-recommend-more.wxml','./components/order-map/order-map.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_26_1()
var f3L=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var c4L=e_[x[0]].j
var h5L=e_[x[0]].i
_ic(x[1],e_,x[0],e,s,f3L,gg);
_ai(h5L,x[2],e_,x[0],1,139)
_ai(h5L,x[3],e_,x[0],1,200)
_ai(h5L,x[4],e_,x[0],1,235)
_ai(h5L,x[5],e_,x[0],1,289)
var o6L=_v()
_(f3L,o6L)
if(_oz(z,2,e,s,gg)){o6L.wxVkey=1
var bCM=_mz(z,'guide-collection',['bind:closeCbk',3,'curPage',1,'mode',2],[],e,s,gg)
_(o6L,bCM)
}
var oDM=_mz(z,'view',['class',6,'scrollY',1],[],e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,8,e,s,gg)){xEM.wxVkey=1
var cKM=_v()
_(xEM,cKM)
if(_oz(z,9,e,s,gg)){cKM.wxVkey=1
}
cKM.wxXCkey=1
}
var oFM=_v()
_(oDM,oFM)
if(_oz(z,10,e,s,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(oDM,fGM)
if(_oz(z,11,e,s,gg)){fGM.wxVkey=1
var oLM=_mz(z,'async-drug-logistics',['bind:onClickLogisticsPhone',12,'orderCommonInfo',1,'orderOperateArea',2],[],e,s,gg)
_(fGM,oLM)
}
var cHM=_v()
_(oDM,cHM)
if(_oz(z,15,e,s,gg)){cHM.wxVkey=1
var lMM=e_[x[0]].j
_ic(x[6],e_,x[0],e,s,cHM,gg);
lMM.pop()
}
var aNM=_mz(z,'mach-custom-container',['bind:jumpDrug',16,'biz',1,'machData',2,'moduleId',3,'templateId',4],[],e,s,gg)
_(oDM,aNM)
var tOM=_n('view')
_rz(z,tOM,'class',21,e,s,gg)
var e4M=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,24,e,s,gg)){b5M.wxVkey=1
}
b5M.wxXCkey=1
_(tOM,e4M)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,25,e,s,gg)){ePM.wxVkey=1
}
var bQM=_v()
_(tOM,bQM)
if(_oz(z,26,e,s,gg)){bQM.wxVkey=1
}
var oRM=_v()
_(tOM,oRM)
if(_oz(z,27,e,s,gg)){oRM.wxVkey=1
}
var xSM=_v()
_(tOM,xSM)
if(_oz(z,28,e,s,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(tOM,oTM)
if(_oz(z,29,e,s,gg)){oTM.wxVkey=1
}
var fUM=_v()
_(tOM,fUM)
if(_oz(z,30,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(tOM,cVM)
if(_oz(z,31,e,s,gg)){cVM.wxVkey=1
}
var hWM=_v()
_(tOM,hWM)
if(_oz(z,32,e,s,gg)){hWM.wxVkey=1
var o6M=_mz(z,'async-receipt-code',['codeData',33,'orderId',1],[],e,s,gg)
_(hWM,o6M)
}
var oXM=_v()
_(tOM,oXM)
if(_oz(z,35,e,s,gg)){oXM.wxVkey=1
var x7M=_n('view')
_rz(z,x7M,'class',36,e,s,gg)
var f9M=_v()
_(x7M,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_v()
_(cCN,lEN)
if(_oz(z,39,oBN,hAN,gg)){lEN.wxVkey=1
var aFN=_mz(z,'view',['bindtap',40,'class',1,'data-action',2,'data-clickUrl',3,'data-code',4,'data-subtitle',5,'data-title',6],[],oBN,hAN,gg)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,47,oBN,hAN,gg)){tGN.wxVkey=1
}
tGN.wxXCkey=1
_(lEN,aFN)
}
lEN.wxXCkey=1
return cCN
}
f9M.wxXCkey=2
_2z(z,37,c0M,e,s,gg,f9M,'item','index','{{index}}')
var o8M=_v()
_(x7M,o8M)
if(_oz(z,48,e,s,gg)){o8M.wxVkey=1
}
o8M.wxXCkey=1
_(oXM,x7M)
}
var cYM=_v()
_(tOM,cYM)
if(_oz(z,49,e,s,gg)){cYM.wxVkey=1
var eHN=_mz(z,'view',['class',50,'data-action',1],[],e,s,gg)
var bIN=_v()
_(eHN,bIN)
var oJN=function(oLN,xKN,fMN,gg){
var hON=_v()
_(fMN,hON)
if(_oz(z,54,oLN,xKN,gg)){hON.wxVkey=1
var oPN=_mz(z,'view',['bindtap',55,'class',1,'data-action',2,'data-clickUrl',3,'data-code',4,'data-title',5],[],oLN,xKN,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,61,oLN,xKN,gg)){cQN.wxVkey=1
}
cQN.wxXCkey=1
_(hON,oPN)
}
hON.wxXCkey=1
return fMN
}
bIN.wxXCkey=2
_2z(z,52,oJN,e,s,gg,bIN,'item','index','{{index}}')
var oRN=_mz(z,'view',['bindtap',62,'class',1],[],e,s,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,64,e,s,gg)){lSN.wxVkey=1
var aTN=_v()
_(lSN,aTN)
var tUN=function(bWN,eVN,oXN,gg){
var oZN=_v()
_(oXN,oZN)
if(_oz(z,67,bWN,eVN,gg)){oZN.wxVkey=1
}
oZN.wxXCkey=1
return oXN
}
aTN.wxXCkey=2
_2z(z,65,tUN,e,s,gg,aTN,'item','index','{{index}}')
}
lSN.wxXCkey=1
_(eHN,oRN)
_(cYM,eHN)
}
var oZM=_v()
_(tOM,oZM)
if(_oz(z,68,e,s,gg)){oZM.wxVkey=1
var f1N=_n('view')
_rz(z,f1N,'class',69,e,s,gg)
var c2N=_mz(z,'view',['class',70,'style',1],[],e,s,gg)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,72,e,s,gg)){h3N.wxVkey=1
var c5N=_mz(z,'score',['model',73,'score',1],[],e,s,gg)
_(h3N,c5N)
}
var o4N=_v()
_(c2N,o4N)
if(_oz(z,75,e,s,gg)){o4N.wxVkey=1
}
h3N.wxXCkey=1
h3N.wxXCkey=3
o4N.wxXCkey=1
_(f1N,c2N)
var o6N=_v()
_(f1N,o6N)
var l7N=function(t9N,a8N,e0N,gg){
var oBO=_v()
_(e0N,oBO)
if(_oz(z,78,t9N,a8N,gg)){oBO.wxVkey=1
}
oBO.wxXCkey=1
return e0N
}
o6N.wxXCkey=2
_2z(z,76,l7N,e,s,gg,o6N,'item','index','{{index}}')
_(oZM,f1N)
}
var l1M=_v()
_(tOM,l1M)
if(_oz(z,79,e,s,gg)){l1M.wxVkey=1
}
var a2M=_v()
_(tOM,a2M)
if(_oz(z,80,e,s,gg)){a2M.wxVkey=1
var xCO=_mz(z,'view',['bindtap',81,'class',1,'data-scheme',2],[],e,s,gg)
var fEO=_n('view')
_rz(z,fEO,'class',84,e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'class',85,e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,86,e,s,gg)){oHO.wxVkey=1
}
var cIO=_v()
_(hGO,cIO)
if(_oz(z,87,e,s,gg)){cIO.wxVkey=1
}
oHO.wxXCkey=1
cIO.wxXCkey=1
_(fEO,hGO)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,88,e,s,gg)){cFO.wxVkey=1
}
cFO.wxXCkey=1
_(xCO,fEO)
var oDO=_v()
_(xCO,oDO)
if(_oz(z,89,e,s,gg)){oDO.wxVkey=1
}
oDO.wxXCkey=1
_(a2M,xCO)
}
else if(_oz(z,90,e,s,gg)){a2M.wxVkey=2
var oJO=_mz(z,'view',['bindtap',91,'class',1,'data-scheme',2],[],e,s,gg)
var lKO=_v()
_(oJO,lKO)
if(_oz(z,94,e,s,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(oJO,aLO)
if(_oz(z,95,e,s,gg)){aLO.wxVkey=1
}
lKO.wxXCkey=1
aLO.wxXCkey=1
_(a2M,oJO)
}
var t3M=_v()
_(tOM,t3M)
if(_oz(z,96,e,s,gg)){t3M.wxVkey=1
}
ePM.wxXCkey=1
bQM.wxXCkey=1
oRM.wxXCkey=1
xSM.wxXCkey=1
oTM.wxXCkey=1
fUM.wxXCkey=1
cVM.wxXCkey=1
hWM.wxXCkey=1
hWM.wxXCkey=3
oXM.wxXCkey=1
cYM.wxXCkey=1
oZM.wxXCkey=1
oZM.wxXCkey=3
l1M.wxXCkey=1
a2M.wxXCkey=1
t3M.wxXCkey=1
_(oDM,tOM)
var hIM=_v()
_(oDM,hIM)
if(_oz(z,97,e,s,gg)){hIM.wxVkey=1
var tMO=_mz(z,'drug-recommend-module',['bind:drugJumpRecommend',98,'bind:showDrugMore',1,'drugRecommendItems',2],[],e,s,gg)
_(hIM,tMO)
}
var oJM=_v()
_(oDM,oJM)
if(_oz(z,101,e,s,gg)){oJM.wxVkey=1
}
var eNO=_n('view')
_rz(z,eNO,'class',102,e,s,gg)
var oVO=_n('view')
_rz(z,oVO,'bindtap',103,e,s,gg)
var cWO=_v()
_(oVO,cWO)
if(_oz(z,104,e,s,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
_(eNO,oVO)
var oXO=_n('view')
_rz(z,oXO,'class',105,e,s,gg)
var aZO=_v()
_(oXO,aZO)
var t1O=function(b3O,e2O,o4O,gg){
var o6O=_mz(z,'view',['bindtap',108,'data-index',1,'data-item',2,'data-spuid',3],[],b3O,e2O,gg)
var f7O=_n('view')
_rz(z,f7O,'class',112,b3O,e2O,gg)
var h9O=_n('view')
_rz(z,h9O,'class',113,b3O,e2O,gg)
var o0O=_v()
_(h9O,o0O)
if(_oz(z,114,b3O,e2O,gg)){o0O.wxVkey=1
}
var cAP=_v()
_(h9O,cAP)
if(_oz(z,115,b3O,e2O,gg)){cAP.wxVkey=1
var oBP=_n('view')
_rz(z,oBP,'class',116,b3O,e2O,gg)
var lCP=_v()
_(oBP,lCP)
if(_oz(z,117,b3O,e2O,gg)){lCP.wxVkey=1
}
var aDP=_v()
_(oBP,aDP)
if(_oz(z,118,b3O,e2O,gg)){aDP.wxVkey=1
}
lCP.wxXCkey=1
aDP.wxXCkey=1
_(cAP,oBP)
}
else{cAP.wxVkey=2
var tEP=_v()
_(cAP,tEP)
if(_oz(z,119,b3O,e2O,gg)){tEP.wxVkey=1
}
var eFP=_v()
_(cAP,eFP)
if(_oz(z,120,b3O,e2O,gg)){eFP.wxVkey=1
}
tEP.wxXCkey=1
eFP.wxXCkey=1
}
o0O.wxXCkey=1
cAP.wxXCkey=1
_(f7O,h9O)
var bGP=_n('view')
_rz(z,bGP,'class',121,b3O,e2O,gg)
var oHP=_v()
_(bGP,oHP)
if(_oz(z,122,b3O,e2O,gg)){oHP.wxVkey=1
var xIP=_n('view')
_rz(z,xIP,'class',123,b3O,e2O,gg)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,124,b3O,e2O,gg)){oJP.wxVkey=1
var fKP=_mz(z,'basic-price',['color',125,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],b3O,e2O,gg)
_(oJP,fKP)
var cLP=_mz(z,'basic-price',['color',130,'integerFontSize',1,'price',2,'textDecoration',3],[],b3O,e2O,gg)
_(oJP,cLP)
}
else{oJP.wxVkey=2
var hMP=_mz(z,'basic-price',['color',134,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],b3O,e2O,gg)
_(oJP,hMP)
}
oJP.wxXCkey=1
oJP.wxXCkey=3
oJP.wxXCkey=3
_(oHP,xIP)
}
else{oHP.wxVkey=2
var oNP=_v()
_(oHP,oNP)
if(_oz(z,139,b3O,e2O,gg)){oNP.wxVkey=1
}
oNP.wxXCkey=1
}
oHP.wxXCkey=1
oHP.wxXCkey=3
_(f7O,bGP)
var c8O=_v()
_(f7O,c8O)
if(_oz(z,140,b3O,e2O,gg)){c8O.wxVkey=1
var cOP=_v()
_(c8O,cOP)
if(_oz(z,141,b3O,e2O,gg)){cOP.wxVkey=1
}
cOP.wxXCkey=1
}
else if(_oz(z,142,b3O,e2O,gg)){c8O.wxVkey=2
}
c8O.wxXCkey=1
_(o6O,f7O)
_(o4O,o6O)
return o4O
}
aZO.wxXCkey=4
_2z(z,106,t1O,e,s,gg,aZO,'item','index','{{index}}')
var lYO=_v()
_(oXO,lYO)
if(_oz(z,143,e,s,gg)){lYO.wxVkey=1
}
lYO.wxXCkey=1
_(eNO,oXO)
var oPP=_n('view')
_rz(z,oPP,'class',144,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,145,e,s,gg)){lQP.wxVkey=1
var tSP=_mz(z,'async-inquiry-sell',['bind:onClickInquiryTicket',146,'packageType',1,'sellData',2],[],e,s,gg)
_(lQP,tSP)
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,149,e,s,gg)){aRP.wxVkey=1
var eTP=_mz(z,'view',['class',150,'style',1],[],e,s,gg)
var oVP=_mz(z,'view',['bind:tap',152,'class',1],[],e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,154,e,s,gg)){xWP.wxVkey=1
}
xWP.wxXCkey=1
_(eTP,oVP)
var bUP=_v()
_(eTP,bUP)
if(_oz(z,155,e,s,gg)){bUP.wxVkey=1
}
bUP.wxXCkey=1
_(aRP,eTP)
}
else{aRP.wxVkey=2
var oXP=_v()
_(aRP,oXP)
if(_oz(z,156,e,s,gg)){oXP.wxVkey=1
var cZP=_v()
_(oXP,cZP)
if(_oz(z,157,e,s,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(oXP,h1P)
if(_oz(z,158,e,s,gg)){h1P.wxVkey=1
}
cZP.wxXCkey=1
h1P.wxXCkey=1
}
var fYP=_v()
_(aRP,fYP)
if(_oz(z,159,e,s,gg)){fYP.wxVkey=1
var o2P=_n('view')
_rz(z,o2P,'bind:tap',160,e,s,gg)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,161,e,s,gg)){c3P.wxVkey=1
}
c3P.wxXCkey=1
_(fYP,o2P)
}
oXP.wxXCkey=1
fYP.wxXCkey=1
}
var o4P=_n('view')
_rz(z,o4P,'class',162,e,s,gg)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,163,e,s,gg)){l5P.wxVkey=1
var a6P=_v()
_(l5P,a6P)
if(_oz(z,164,e,s,gg)){a6P.wxVkey=1
}
a6P.wxXCkey=1
}
else{l5P.wxVkey=2
}
l5P.wxXCkey=1
_(oPP,o4P)
var t7P=_v()
_(oPP,t7P)
var e8P=function(o0P,b9P,xAQ,gg){
var fCQ=_v()
_(xAQ,fCQ)
if(_oz(z,167,o0P,b9P,gg)){fCQ.wxVkey=1
}
fCQ.wxXCkey=1
return xAQ
}
t7P.wxXCkey=2
_2z(z,165,e8P,e,s,gg,t7P,'item','index','{{index}}')
lQP.wxXCkey=1
lQP.wxXCkey=3
aRP.wxXCkey=1
_(eNO,oPP)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,168,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,169,e,s,gg)){oPO.wxVkey=1
var cDQ=_v()
_(oPO,cDQ)
var hEQ=function(cGQ,oFQ,oHQ,gg){
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,172,cGQ,oFQ,gg)){aJQ.wxVkey=1
var tKQ=_n('view')
_rz(z,tKQ,'class',173,cGQ,oFQ,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,174,cGQ,oFQ,gg)){eLQ.wxVkey=1
}
var bMQ=_v()
_(tKQ,bMQ)
if(_oz(z,175,cGQ,oFQ,gg)){bMQ.wxVkey=1
}
eLQ.wxXCkey=1
bMQ.wxXCkey=1
_(aJQ,tKQ)
}
aJQ.wxXCkey=1
return oHQ
}
cDQ.wxXCkey=2
_2z(z,170,hEQ,e,s,gg,cDQ,'item','index','{{index}}')
}
var oNQ=_n('view')
_rz(z,oNQ,'class',176,e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,177,e,s,gg)){xOQ.wxVkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,178,e,s,gg)){oPQ.wxVkey=1
}
var fQQ=_v()
_(oNQ,fQQ)
if(_oz(z,179,e,s,gg)){fQQ.wxVkey=1
}
xOQ.wxXCkey=1
oPQ.wxXCkey=1
fQQ.wxXCkey=1
_(eNO,oNQ)
var xQO=_v()
_(eNO,xQO)
if(_oz(z,180,e,s,gg)){xQO.wxVkey=1
}
var oRO=_v()
_(eNO,oRO)
if(_oz(z,181,e,s,gg)){oRO.wxVkey=1
var cRQ=_n('view')
_rz(z,cRQ,'class',182,e,s,gg)
var oTQ=_n('view')
_rz(z,oTQ,'class',183,e,s,gg)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,184,e,s,gg)){cUQ.wxVkey=1
}
var oVQ=_v()
_(oTQ,oVQ)
if(_oz(z,185,e,s,gg)){oVQ.wxVkey=1
}
cUQ.wxXCkey=1
oVQ.wxXCkey=1
_(cRQ,oTQ)
var hSQ=_v()
_(cRQ,hSQ)
if(_oz(z,186,e,s,gg)){hSQ.wxVkey=1
}
hSQ.wxXCkey=1
_(oRO,cRQ)
}
var fSO=_v()
_(eNO,fSO)
if(_oz(z,187,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(eNO,cTO)
if(_oz(z,188,e,s,gg)){cTO.wxVkey=1
}
var hUO=_v()
_(eNO,hUO)
if(_oz(z,189,e,s,gg)){hUO.wxVkey=1
}
bOO.wxXCkey=1
oPO.wxXCkey=1
xQO.wxXCkey=1
oRO.wxXCkey=1
fSO.wxXCkey=1
cTO.wxXCkey=1
hUO.wxXCkey=1
_(oDM,eNO)
var lWQ=_mz(z,'mach-custom-container',['bind:click',190,'biz',1,'machData',2,'moduleId',3,'packageType',4,'styles',5,'templateId',6],[],e,s,gg)
_(oDM,lWQ)
var aXQ=_n('view')
_rz(z,aXQ,'class',197,e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,198,e,s,gg)){tYQ.wxVkey=1
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,199,e,s,gg)){b1Q.wxVkey=1
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,200,e,s,gg)){o2Q.wxVkey=1
}
o2Q.wxXCkey=1
}
else{b1Q.wxVkey=2
var x3Q=_v()
_(b1Q,x3Q)
if(_oz(z,201,e,s,gg)){x3Q.wxVkey=1
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,202,e,s,gg)){o4Q.wxVkey=1
}
o4Q.wxXCkey=1
}
x3Q.wxXCkey=1
}
b1Q.wxXCkey=1
}
var eZQ=_v()
_(aXQ,eZQ)
if(_oz(z,203,e,s,gg)){eZQ.wxVkey=1
}
tYQ.wxXCkey=1
eZQ.wxXCkey=1
_(oDM,aXQ)
var f5Q=_n('view')
_rz(z,f5Q,'class',204,e,s,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,205,e,s,gg)){c6Q.wxVkey=1
}
var h7Q=_v()
_(f5Q,h7Q)
if(_oz(z,206,e,s,gg)){h7Q.wxVkey=1
}
var o8Q=_v()
_(f5Q,o8Q)
if(_oz(z,207,e,s,gg)){o8Q.wxVkey=1
}
c6Q.wxXCkey=1
h7Q.wxXCkey=1
o8Q.wxXCkey=1
_(oDM,f5Q)
xEM.wxXCkey=1
oFM.wxXCkey=1
fGM.wxXCkey=1
fGM.wxXCkey=3
cHM.wxXCkey=1
hIM.wxXCkey=1
hIM.wxXCkey=3
oJM.wxXCkey=1
_(f3L,oDM)
var c7L=_v()
_(f3L,c7L)
if(_oz(z,208,e,s,gg)){c7L.wxVkey=1
}
var c9Q=_v()
_(f3L,c9Q)
var o0Q=_oz(z,210,e,s,gg)
var lAR=_gd(x[0],o0Q,e_,d_)
if(lAR){
var aBR=_1z(z,209,e,s,gg) || {}
var cur_globalf=gg.f
c9Q.wxXCkey=3
lAR(aBR,aBR,c9Q,gg)
gg.f=cur_globalf
}
else _w(o0Q,x[0],1,26375)
var tCR=_v()
_(f3L,tCR)
var eDR=_oz(z,212,e,s,gg)
var bER=_gd(x[0],eDR,e_,d_)
if(bER){
var oFR=_1z(z,211,e,s,gg) || {}
var cur_globalf=gg.f
tCR.wxXCkey=3
bER(oFR,oFR,tCR,gg)
gg.f=cur_globalf
}
else _w(eDR,x[0],1,26432)
var o8L=_v()
_(f3L,o8L)
if(_oz(z,213,e,s,gg)){o8L.wxVkey=1
var xGR=_mz(z,'pack-fee-rule',['bind:onCloseFeeRule',214,'detail',1,'list',2,'type',3],[],e,s,gg)
_(o8L,xGR)
}
var oHR=_mz(z,'picker-custom',['animate',218,'bind:close',1,'packageType',2,'show',3],[],e,s,gg)
var fIR=_n('view')
_rz(z,fIR,'slot',222,e,s,gg)
var cJR=_v()
_(fIR,cJR)
var hKR=_oz(z,224,e,s,gg)
var oLR=_gd(x[0],hKR,e_,d_)
if(oLR){
var cMR=_1z(z,223,e,s,gg) || {}
var cur_globalf=gg.f
cJR.wxXCkey=3
oLR(cMR,cMR,cJR,gg)
gg.f=cur_globalf
}
else _w(hKR,x[0],1,27063)
_(oHR,fIR)
_(f3L,oHR)
var l9L=_v()
_(f3L,l9L)
if(_oz(z,225,e,s,gg)){l9L.wxVkey=1
var oNR=_mz(z,'async-beta-health-member-modal',['bind:closeModal',226,'bind:jumpToBeta',1,'bind:openModal',2,'data',3,'packageType',4],[],e,s,gg)
_(l9L,oNR)
}
var lOR=_mz(z,'async-dialog-common',['bind:cancel',231,'bind:sure',1,'cancelImage',2,'cancelText',3,'headerText',4,'packageType',5,'show',6,'sureText',7],[],e,s,gg)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,239,e,s,gg)){aPR.wxVkey=1
}
aPR.wxXCkey=1
_(f3L,lOR)
var a0L=_v()
_(f3L,a0L)
if(_oz(z,240,e,s,gg)){a0L.wxVkey=1
var tQR=_mz(z,'activity-pop',['activityPopData',241,'packageType',1,'viewId',2],[],e,s,gg)
_(a0L,tQR)
}
var tAM=_v()
_(f3L,tAM)
if(_oz(z,244,e,s,gg)){tAM.wxVkey=1
var eRR=_mz(z,'async-drug-medicare-dialog',['bind:drug_order_cancel',245,'bind:drug_order_confirm',1,'cancelCopywriting',2,'confirmCopywriting',3,'subTitle',4,'title',5],[],e,s,gg)
_(tAM,eRR)
}
var eBM=_v()
_(f3L,eBM)
if(_oz(z,251,e,s,gg)){eBM.wxVkey=1
var bSR=_mz(z,'async-split-order-dialog',['bind:onOrderCancel',252,'bind:onOrderPay',1,'bind:onSplitOrderDialogClose',2,'dialogType',3,'orderBatchInfo',4],[],e,s,gg)
_(eBM,bSR)
}
o6L.wxXCkey=1
o6L.wxXCkey=3
c7L.wxXCkey=1
o8L.wxXCkey=1
o8L.wxXCkey=3
l9L.wxXCkey=1
l9L.wxXCkey=3
a0L.wxXCkey=1
a0L.wxXCkey=3
tAM.wxXCkey=1
tAM.wxXCkey=3
eBM.wxXCkey=1
eBM.wxXCkey=3
h5L.pop()
h5L.pop()
h5L.pop()
h5L.pop()
c4L.pop()
_(r,f3L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/order-info.wxml'] = [$gwx1_XC_26, './package/order-info/order-info.wxml'];else __wxAppCode__['package/order-info/order-info.wxml'] = $gwx1_XC_26( './package/order-info/order-info.wxml' );
	;__wxRoute = "package/order-info/order-info";__wxRouteBegin = true;__wxAppCurrentFile__="package/order-info/order-info.js";define("package/order-info/order-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/slicedToArray"),i=require("../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/business/newOwlErrorManager.js"),s=e(require("../../utils/business/errorInfoReport.js")),d=require("../../utils/pay-madicare.js"),c=e(require("../../components/cart/cart-manager/index.js")),l=require("../../utils/business/subscribeMessage.js"),u=require("../../adapter/index.js"),_=e(require("./drug-strict.js")),p=e(require("./share-activity/share-popup.js")),h=e(require("../../utils/get-poi-id.js")),f=require("./components/drug-recommend-module/get-labels.js"),m=require("../../config/package-constants.js"),g=require("../../constants.js"),v=e(require("../../sdk/buz-api/drug-new-pay-cashier.js")),w=require("../../utils/sg-x-ab-base.js"),b=require("./constant.js"),y=e(require("../../sdk/app.drug.js")),x=require("../../utils/param.js"),D=["view_id","order_id","from","poi_id","poi_id_str","g_source","auto_scheme","auto_show_split_dialog"],k=require("../../utils/promise-try.js"),S=require("../../utils/format-medicare-dialog-params.js").formatPayParams,M=1,P=2,I=require("../../api/analytics.js"),C=I.event,O=I.manual_pv,R=require("./components/activity-pop/activity-pop.js"),T=require("../../sdk/drug-context-need2deprecated.js"),A=2,E=require("../../api/index.js"),j=E.pay,q=E.orderDetail,N=E.orderStatus,F=E.prescriptionInfo,H=E.orderCancel,L=E.orderConfirmReceive,B=E.orderHistoryStatus,J=E.cancelRefundComplaints,U=E.checkPay,z=E.getDrugRecommendModule,V=E.getDrugRecommendMore,G=require("../../utils/business/mtpay.js"),Y=G.mtpay,W=G.isMtpay,K=require("../privacy_protection/index.js"),Q=require("../utils/buy-again.js"),X=require("../../constants.js"),$=X.CONTACT_PHONE,Z=X.URL_PREFIX,ee=X.isBaiduSmartApp,te=require("../../utils/format-price.js"),ie=require("../../utils/fix-price.js"),ae=require("../../utils/mix.js"),re=require("./log.js"),oe=require("../../weapp-redux/index.js").connect,ne=require("../../api/wx.js"),se=ne.makePhoneCall,de=ne.requestPayment,ce=require("../../utils/med-ab-util.js").medAbPay,le=require("../../utils/format-time.js"),ue=require("../../utils/image-scale.js"),_e=require("../../pages/base.js"),pe=u.wxAPI.navigateTo,he=u.wxAPI.switchTab,fe=u.wxAPI.redirectTo,me={pageName:"order-info",data:{currentPanel:"status",attention_info:null,statusData:{},statusStreamDetail:{},detailOrderInfo:{},isUnifyPriceExp:!1,foodListCopy:[],foodToggleWord:"展开更多",moreFoodImgClass:"",reminderToastHidden:!0,activeIcon:"",activeIndex:0,isSelfDeliveryType:!1,modalHidden:!0,showMoreButton:!1,btns:[],orderHistoryStatus:[],status_bottom_text:"",status_bottom_text_strong:"",showMap:0,mapdata:{},status_operate_area:null,rider_operate_area:null,refund_area:null,poi_coupon:{},resultModalShown:!1,historyShow:!1,canUseClipbord:!!wx.setClipboardData,formatted_delivery_time:"",disableReload:!1,operator_countdown_time:"",countDownTimer:null,isShowGuide:!1,order_id:"",view_id:"",rpInfoMach:null,doctorAction:null,isWeb:!1,fstDesc:null,isSelfSend:!1,isShowFeeRule:!1,showDrugRecommendMore:!1,showDrugRecomModule:!1,drugRecommendItems:[],recommendMoreCards:[],orderInfoTips:[],pageTokenMetric:"WXOrderInfo",showAddressModify:!1,showLogisticsInfo:!1,special_ap_fee:[],showMtImEntrance:!1,showAfterPayAreaStyle:!1,showNormalPayModal:!1,title:"",subTitle:"",cancelCopywriting:"",confirmCopywriting:"",drugOrderPayBatchInfo:void 0,drugShowSplitOrderDialog:!1,drugSplitDialogType:0,betaMemberModalData:null,isSGather:!1},phone_list:[],id:"",mapSwtich:0,swiperTo:-1,pageScrollY:0,mapHeight:-1,isHide:!1,goToDrugMessageBehind:function(){var e=this;return o(r().mark((function t(){var i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data.drugMessageData.schema_url,t.next=3,e._toMedicineScheme(i);case 3:case"end":return t.stop()}}),t)})))()},_toMedicineScheme:function(e){var t=this;return o(r().mark((function i(){var a,n,s,d;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(a=t.data.detailOrderInfo.foodlist){i.next=4;break}return setTimeout(o(r().mark((function i(){return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.next=2,t._toMedicineScheme(e);case 2:case"end":return i.stop()}}),i)}))),100),i.abrupt("return");case 4:return n=a.map((function(e){return e.spu_id})).join(","),s="".concat(e,"&spu_ids=").concat(encodeURIComponent(n)),i.prev=6,d=s.replace(/\/(sub-drug\/epidemic)/,"/sub_medicine_pages/medicine/pages/epidemic"),i.next=10,pe({url:"".concat(d,"&true_view_id=").concat(t.view_id),notNeedAdapter:!1});case 10:i.next=15;break;case 12:i.prev=12,i.t0=i.catch(6),pe({url:"".concat(s,"&true_view_id=").concat(t.view_id)});case 15:case"end":return i.stop()}}),i,null,[[6,12]])})))()},onPreLoad:function(e){var t=e.view_id;return N({order_view_id:t})},getMapHeight:function(){var e=this;wx.canIUse&&wx.canIUse("createSelectorQuery")&&wx.createSelectorQuery().select("#map").fields({size:!0},(function(t){t&&(e.mapHeight=t.height)})).exec()},visbilityChange:function(){},onClick_pay:function(e){var t=this;return o(r().mark((function i(){var o,n,_,p,f,m,g,w,b,y,x,D,k,M,P,I,O,R,A,E,q,N,F,H,L,B,J;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=e.detail,n=o.x,_=o.y,p=e.noYbPay,f=e.split,m=void 0===f?0:f,g=null,i.prev=2,i.next=5,(0,l.getTemplateId)(t.view_id);case 5:g=i.sent,i.next=11;break;case 8:i.prev=8,i.t0=i.catch(2),console.error(i.t0);case 11:return t.loading(!0),i.prev=12,w="health"===t.biz_line&&!1,null,b={wm_order_id_view:t.view_id,touchPoint:"".concat(n,",").concat(_),no_yb_pay:p,split:m},y={},i.prev=17,x=w?ce(j):j,i.next=21,x(b);case 21:y=i.sent,s.default.raptorSetMetric("MEDPayAPISuccess",1,{operateType:"order-info"}),i.next=30;break;case 25:i.prev=25,i.t1=i.catch(17),D=i.t1||{},k=D.extra_data,M=D.subCode,Object.assign(y,{extra_data:k,subCode:M}),s.default.raptorSetMetric("MEDPayAPIFail",1,{operateType:"order-info",exp_code:i.t1.code||999,exp_msg:i.t1.msg||i.t1.message||"MEDPayAPIFail".concat(JSON.stringify(i.t1))});case 30:if(t.loading(!1),!y.pay_scheme){i.next=34;break}return(0,d.payMedicareTo)(y.pay_scheme,"&poi_id=".concat(t.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(t.data.detailOrderInfo.poi_id_str)),i.abrupt("return");case 34:if(!("B_MEDICARE_PAY_EXIST_RECORD_FAILED"===y.subCode)){i.next=39;break}return P=S(y),I=P.content,O=P.title,R=P.cancelCopywriting,A=P.confirmCopywriting,t.setData({subTitle:I,title:O,cancelCopywriting:R,confirmCopywriting:A,showNormalPayModal:!0}),i.abrupt("return");case 39:y.pay_tip,i.next=42;break;case 42:if(!W(y)){i.next=50;break}return C({event_type:"order",val_bid:"b_o1xwklwf",val_lab:{poi_id:(0,h.default)(t.data.detailOrderInfo.wm_poi_id,t.data.detailOrderInfo.poi_id_str),order_id:t.view_id,custom:{status:0}}}),"",E=Z,q=ee?"/pages/successtip/successtip?mtOrderViewId=".concat(t.view_id):"".concat(E,"/package/order-info/order-info?order_id=").concat(t.order_id,"&poi_id=").concat(t.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(t.data.detailOrderInfo.poi_id_str||"","&view_id=").concat(t.view_id),i.next=49,Y(a(a({},y),{},{hash_id:t.view_id,pay_success_url:q}));case 49:return i.abrupt("return");case 50:if(i.prev=50,!w){i.next=57;break}return"/shangou2",i.next=55,(0,v.default)({data:y,tmpl_ids:g,callback_path:"".concat("/shangou2","/package/order-info/order-info?order_id=").concat(t.order_id,"&poi_id=").concat(t.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(t.data.detailOrderInfo.poi_id_str||"","&view_id=").concat(t.view_id)});case 55:i.next=59;break;case 57:return i.next=59,de(y);case 59:t.alert({message:"支付成功"}),s.default.raptorSetMetric("MEDRequestPaymentSuccess",1,{operateType:"order-info"}),i.next=67;break;case 63:i.prev=63,i.t2=i.catch(50),t.alert({message:"支付失败"}),s.default.raptorSetMetric("MEDRequestPaymentFail",1,{exp_code:i.t2.code||999,exp_msg:i.t2.msg||i.t2.message||JSON.stringify(i.t2),operateType:"order-info"});case 67:if(t.data.isWeb||w){i.next=76;break}return i.prev=68,i.next=71,(0,l.handleSubscribeMessage)(g,t.view_id);case 71:i.next=76;break;case 73:i.prev=73,i.t3=i.catch(68),console.error("订阅消息异常");case 76:C({event_type:"order",val_bid:"b_o1xwklwf",val_lab:{poi_id:(0,h.default)(t.data.detailOrderInfo.wm_poi_id,t.data.detailOrderInfo.poi_id_str),order_id:t.view_id,custom:{status:0}}}),N=(0,u.getStore)().getState(),F=N.poi,H=F.id,L=F.poi_id_str;try{c.default.getCartById(L||H).clear(),T.clearCartByPoi(H,L)}catch(e){console.error(e)}if(!w){i.next=81;break}return i.abrupt("return");case 81:t.reload(),i.next=92;break;case 84:i.prev=84,i.t4=i.catch(12),B=i.t4.code,"您已取消支付"!==(J=i.t4.message)&&(B?s.default.raptorSetMetric("pay-fail(order-info)",1,{poi_id_str:t.data.detailOrderInfo.poi_id_str,message:J}):s.default.reportErrorInfo("pay-fail(order-info)",J)),C({event_type:"order",val_bid:"b_o1xwklwf",val_lab:{poi_id:(0,h.default)(t.data.detailOrderInfo.wm_poi_id,t.data.detailOrderInfo.poi_id_str),order_id:t.view_id,custom:{status:1}}}),t.loading(!1),t.alert({message:J});case 92:case"end":return i.stop()}}),i,null,[[2,8],[12,84],[17,25],[50,63],[68,73]])})))()},onClick_cancelrefund:function(e){var t=this;return o(r().mark((function i(){return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:t.confirm({message:e||"取消退款后，当前退款流程将结束，确定取消退款吗？",ok:function(){var e=o(r().mark((function e(){var i;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.loading(!0),e.prev=1,e.next=4,J({hash_id:t.view_id});case 4:return t.loading(!1),e.next=7,t.reload();case 7:1===t.data.showMap&&t.setData({showMap:0,disableReload:!0}),t.alert({message:"取消退款成功",ok:function(){t.setData({showMap:t.mapSwtich,disableReload:!1})}}),e.next=16;break;case 11:e.prev=11,e.t0=e.catch(1),i=e.t0.message,t.loading(!1),t.alert({message:i});case 16:case"end":return e.stop()}}),e,null,[[1,11]])})));return function(){return e.apply(this,arguments)}}()});case 1:case"end":return i.stop()}}),i)})))()},catNavigateTo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(e,{fail:function(){s.default.reportErrorInfo("orderInfo-refund-fail","点击退款后跳转异常")}}),pe(e)},onClick_comment:function(){this.catNavigateTo({url:"/sub-inner/poi-comment/poi-comment?poi_id=".concat(this.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(this.data.detailOrderInfo.poi_id_str||"","&hash_id=").concat(this.view_id,"&from=order-info")}),C({event_type:"click",val_bid:"b_waimai_ud633ryx_mc",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),order_id:this.view_id}})},isSelfDeliveryType:function(e,t){return e===A||!!t},getFormattedDeliveryTime:function(e){return e.formatted_delivery_time||e.order_common_info&&e.order_common_info.formatted_delivery_time||""},onClick_confirm:function(){var e,t=this;1===this.data.showMap&&this.setData({showMap:0,disableReload:!0}),this.confirm({message:"确认商品已送达？",ok:(e=o(r().mark((function e(){var i,a,o,n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.setData({showMap:t.mapSwtich,disableReload:!1}),t.loading(!0),e.prev=2,e.next=5,L({hash_id:t.view_id});case 5:i=e.sent,a=i.lottery_tip,o=i.poi_coupon,t.loading(!1),t.reload(),a?t.alert({message:a}):o?t.showModal({poi_coupon:o}):t.toast({message:"订单已完成，快去评价吧"}),e.next=17;break;case 12:e.prev=12,e.t0=e.catch(2),n=e.t0.message,t.loading(!1),t.alert({message:n});case 17:case"end":return e.stop()}}),e,null,[[2,12]])}))),function(){return e.apply(this,arguments)}),cancel:function(){t.setData({showMap:t.mapSwtich,disableReload:!1})}})},showModal:function(e){var t=e.poi_coupon;this.setData({poi_coupon:t,resultModalShown:!0})},confirmReultModal:function(){this.setData({poi_coupon:{},resultModalShown:!1})},cancelOrder:function(){var e=arguments,t=this;return o(r().mark((function i(){var a,n,s,d,c;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return a=e.length>0&&void 0!==e[0]?e[0]:0,t.loading(!0),i.prev=2,i.next=5,H({hash_id:t.view_id,op_scenario_code:a});case 5:t.loading(!1),t.reload(),1===t.data.showMap&&t.setData({showMap:0,disableReload:!0}),t.alert({message:"取消成功",ok:function(){t.setData({showMap:t.mapSwtich,disableReload:!1})}}),i.next=19;break;case 11:i.prev=11,i.t0=i.catch(2),n=i.t0.message,s=i.t0.msg,d=i.t0.data,t.loading(!1),(c=d&&d.poi_phone||"")?(1===t.data.showMap&&t.setData({showMap:0,disableReload:!0}),t.confirm({message:d.failure_descriptiom,ok:function(){var e=o(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!t.data.privacy.usingPrivacy||t.isGangaotaiPhone()){e.next=6;break}t.fetchPrivacy("SHOPPER"),e.next=9;break;case 6:return t.setData({showMap:t.mapSwtich,disableReload:!1}),e.next=9,se({phoneNumber:c});case 9:e.next=15;break;case 11:e.prev=11,e.t0=e.catch(0),t.setData({showMap:0}),t.alert({message:"请拨打商家电话：".concat(c),ok:function(){t.setData({showMap:t.mapSwtich,disableReload:!1})}});case 15:case"end":return e.stop()}}),e,null,[[0,11]])})));return function(){return e.apply(this,arguments)}}(),cancel:function(){t.setData({showMap:t.mapSwtich,disableReload:!1})},textOK:"联系商家",textCancel:"再等等"})):t.alert({message:n||s});case 19:case"end":return i.stop()}}),i,null,[[2,11]])})))()},onClick_cancel:function(){var e=this,t=this.data.statusData.pay_status,i=t===b.PAY_STATUS.PAY_SUCCESS?"取消订单后，款项将原路退回到您的支付账户;详情请查看退款进度":"确定取消订单",a=t===b.PAY_STATUS.PAY_SUCCESS?"取消订单并退款":"";1===this.data.showMap&&this.setData({showMap:0,disableReload:!0}),this.confirm({title:a,message:i,textOK:"取消订单",textCancel:"先等等",ok:function(){e.setData({showMap:e.mapSwtich,disableReload:!1}),e.cancelOrder()},cancel:function(){e.setData({showMap:e.mapSwtich,disableReload:!1})}})},onClick_appeal:function(e){var t=this;1===this.data.showMap&&this.setData({showMap:0,disableReload:!0}),this.confirm({title:"建议联系商家",message:"提前联系商家可以提高退款效率哦",textOK:"联系商家",textCancel:"申请退款",showCloseButton:!0,ok:function(){var e=t.data.privacy.usingPrivacy;t.data.showMtImEntrance?t.onClickMtIm():e&&!t.isGangaotaiPhone()?t.fetchPrivacy("SHOPPER"):(t.setData({showMap:t.mapSwtich,disableReload:!1}),t.onClickContactPoi())},cancel:function(){t.setData({showMap:t.mapSwtich,disableReload:!1});var i=e.currentTarget.dataset.clickurl;i&&i.length>0?pe({url:"".concat(i,"&onHideRemain=1&banReload=true"),notNeedAdapter:!1}):pe({url:"/sub-inner/refund-apply/refund-apply?view_id=".concat(t.view_id)})}})},onClick_refund_process:function(e){var t=e.currentTarget.dataset.scheme;t&&t.length>0?pe({url:t,notNeedAdapter:!1}):pe({url:"/sub-inner/refund-progress/refund-progress?view_id=".concat(this.view_id,"&from=order-info")})},parsePhoneCall:function(e){return String(e).indexOf("_")>-1?"00".concat(String(e).replace("_")):e},onClickPhoneCall:function(){for(var e=this.phone_list,t=e.length,i=[],a=[],r=0;r<t;++r){var o=e[r],n=o.phone,s=o.title;i.push(this.parsePhoneCall(n)),a.push("".concat(s,"：").concat(this.parsePhoneCall(n)))}i.push($),a.push("客服电话：".concat($)),this.showPhoneCall({phones:i,texts:a})},onClickContact:function(e){var t=e.currentTarget.dataset.phone;try{this.data.privacy.usingPrivacy&&!this.isGangaotaiPhone()?this.fetchPrivacy("RUNNER"):this.showPhoneCall({phones:[this.parsePhoneCall(t)],texts:["骑手电话：".concat(this.parsePhoneCall(t))]})}catch(e){s.default.reportErrorInfo("orderInfo-contactRider-fail","联系骑手点击异常")}},isGangaotaiPhone:function(){var e=this.data.privacy.dailingPhone,t=this.genPrivacyReqParam(),i=e||t.user_phone;return String(i).indexOf("_")>-1},onClickContactPoi:function(){var e=this;try{var t=this.data.privacy.usingPrivacy,i=[];for(var a in this.data.detailOrderInfo.phone_list)i.push(this.parsePhoneCall(this.data.detailOrderInfo.phone_list[a].phone));var r=i.map((function(t){return"商家电话：".concat(e.parsePhoneCall(t))}));t&&!this.isGangaotaiPhone()?this.fetchPrivacy("SHOPPER"):this.showPhoneCall({phones:i,texts:r})}catch(e){s.default.reportErrorInfo("orderInfo-contactShop-fail","联系商家点击异常")}},onClickMtIm:function(){this.data.showMtImEntrance&&pe({url:this.data.detailOrderInfo.medicalExtra.contactPoiImUrl,notNeedAdapter:!0})},clickService:function(){var e=this.data.detailOrderInfo.service_page_url;pe({url:"".concat("","/pages/web-view/web-view?type=DIRECT&webviewUrl=").concat(encodeURIComponent(e)),notNeedAdapter:!1})},onClickStatusText:function(e){var t=e.currentTarget.dataset,i=t.action,a=t.val;if("refund-detail"===i){var r=this.view_id;pe({url:"/sub-inner/refund-detail/refund-detail?hash_id=".concat(r,"&refund_no=").concat(a)})}else"call"===i&&this.showPhoneCall({phones:[this.parsePhoneCall(a)],texts:["拨打电话：".concat(this.parsePhoneCall(a))]})},copyFoodList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0;return t>0?e.slice(0,t):e},medicalQuestionnaireJumpUrl:function(e){var t=e.currentTarget.dataset.couponinfo.jump_url,i=e.currentTarget.dataset.couponinfo.coupon_id;this.lxDrugQuestionnaireClick(i,2,this.view_id,2509),pe({url:t})},onClickInquiryTicket:function(e){var t=e.detail.currentTarget.dataset.item,i=t.coupon_info.jump_url,a=t.coupon_info.product_id;i&&(this.lxDrugSpecialApFeeClick({order_id:this.view_id,poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),saving_package_id:a}),pe({url:i}))},onClickFoodToggle:function(){var e=this.data,t=e.detailOrderInfo.foodlist,i=e.foodListCopy,a=t.length>i.length;a||wx.pageScrollTo({scrollTop:0,duration:300}),this.setData({foodToggleWord:a?"点击收起":"展示更多",moreFoodImgClass:a?"trans":""});var r=this.copyFoodList(t,a?-1:3);this.setData({foodListCopy:r})},onClickShop:function(){C({event_type:"click",val_bid:"b_zvjw3u1s",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),custom:{order_id:this.view_id}}}),pe({url:"/pages/restaurant/restaurant?poi_id=".concat(this.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(this.data.detailOrderInfo.poi_id_str||"","&from=order_info"),isPreLoad:!0})},onClickFoodToShop:function(e){var t=e.currentTarget.dataset,i=t.item,a=t.spuid,r=t.index;C({event_type:"click",val_bid:"b_wtg1lknk",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),index:r,custom:{spu_id:a,order_id:this.view_id}}}),"health"===this.biz_line&&i.click_url?pe({url:i.click_url,isPreLoad:!0,notNeedAdapter:!0}):pe({url:"/pages/restaurant/restaurant?poi_id=".concat(this.data.detailOrderInfo.wm_poi_id,"&poi_id_str=").concat(this.data.detailOrderInfo.poi_id_str||"","&spu_id=").concat(a,"&from=order_info"),isPreLoad:!0})},loadOrderDetail:function(){var e=this;return o(r().mark((function t(){var i,o,n,d,c,l,u,_,p,h,f,m,g,v,b,y,x,D,k,S,M,P,I,C,O,R,T,A,E,j,N,F,H,L,B,J,U,z,V,G,Y,W,K,Q;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s.default.raptorSetMetric("MED".concat(e.data.pageTokenMetric,"APIRequest"),1,{current:"detail"}),!e.data.detailOrderInfo.id||"health"===e.biz_line){t.next=4;break}return t.abrupt("return");case 4:return e.loading(!0),i=e.view_id,o=e.data.pageTokenMetric,t.prev=7,t.next=10,q({id:i});case 10:if(n=t.sent,d=n.wm_poi_id,c=n.poi_id_str,d&&c||s.default.catReportDrug("orderDetail-return-no-poi_id",JSON.stringify({poi_id_str:c,wm_poi_id:d}),"error"),e.biz_line=n.biz_line,s.default.raptorSetMetric("MED".concat(o,"APIRequestSuccess"),1,{current:"detail"}),s.default.raptorSetMetric("MED".concat(o,"PageRenderStart"),1,{current:"detail"}),l=(0,w.mtOrderdetailExperFn)((function(e){s.default.raptorSetMetric("mt-x-jump-order-info-ab-error",1,{type:"get mt order info ab info error",errorInfo:JSON.stringify(e)})})),u=n.business_type,_=n.biz_line,!l||"shangou"!==_){t.next=21;break}return wx.redirectTo({url:"/waimai/pages/order-info/order-info?view_id=".concat(e.view_id,"&biz_type=").concat("shangou"===_?0:9,"&patch_order_role=0&business_type=").concat(u||"","&biz_line=").concat(_),fail:function(e){s.default.raptorSetMetric("sg-x-jump-wm-order-info-error",1,{type:"sg jump mt order info  error",errorInfo:JSON.stringify(e)})}}),t.abrupt("return");case 21:for(n.poi_icon=ue(n.poi_icon,36),p=n.discounts,h=n.foodlist,f=p.length-1;f>-1;--f)(m=p[f]).icon_url=ue(m.icon_url,0,0,"o");for(g=h.length-1;g>-1;--g)v=h[g],b=v.original_price,y=v.count,x=v.icon_url,D=v.spec,k=v.attrs,S=v.picture,M=v.coupon_info,v.icon_url=ue(x,32),v.picture=ue(S),v._sub_original_price=te(Math.round(100*b)*y),P=[],D&&P.push(D),k.length>0&&(P=P.concat(k.map((function(e){return e.value})))),v.attrInfo=P,M&&1===M.status&&e.lxDrugQuestionnaireView(M.coupon_id,2,e.view_id,2509);n._order_time=le(n.order_time),e.setData({phone_list:n.phone_list,special_ap_fee:n.special_ap_fee||[],wm_poi_id:n.wm_poi_id,poi_id_str:n.poi_id_str,biz_line:n.biz_line,showMtImEntrance:n.medicalExtra&&n.medicalExtra.contactPoiImUrl&&!0,drugOrderPayBatchInfo:n.medicalExtra?n.medicalExtra.orderPayBatchInfo:void 0,isSGather:!!Number(n.sg_gather_flag)}),"health"===n.biz_line&&n.special_ap_fee&&n.special_ap_fee.length>0&&e.lxDrugSpecialApFeeView(n),I=n.original_price,C=n.total,O=n.box_total_price,R=n.shipping_fee,T=n.longitude,A=n.latitude,E=n.discount_price,j=void 0===E?-1:E,N=n.after_pay_method_icon,F=n.after_pay_method_tips,H=n.after_pay_tips,e.recipientLongitude=T,e.recipientLatitude=A,L=Math.round(100*I)-Math.round(100*C),B=L>0?te(L):"",n._discountPrice=j>0||0===j?ie(j):B,n.id=i,n.packing_bag&&(n._packing_bag_fee=ie(n.packing_bag.packing_bag_fee),n.packing_bag_fee=n.packing_bag.packing_bag_fee),n._box_total_price=ie(O),n._shipping_fee=ie(R),n._total=ie(C),"shangou"===n.biz_line&&n.sg_extend_info&&"1"===n.sg_extend_info.use_actual_pay_total&&n.actual_pay_total&&n.actual_pay_total>0&&(n._total=ie(n.actual_pay_total)),n.total_box_price&&n.total_box_price.activity_total_order_box_price&&(J=n.total_box_price,n.isSGPoi=J&&J.hasOwnProperty("activity_total_order_box_price")&&!(0===J.activity_total_order_box_price&&J.total_box_price),n._packing_total=J.activity_total_order_box_price,n._packing_total_desc=J.activity_total_order_box_price_desc,n._show_fee_rule_modal=J.box_price_items&&J.box_price_items.length||J.activity_packing_bag_price),U=e.copyFoodList(h,3),z=n.recipient_phone,V=e.parsePhone(z),G=V.phone,Y=V.prefix,n.deliveryPhone=G,n.deliveryPhonePrefix=Y,e.setData({detailOrderInfo:a(a({},n),{},{idTrim:(n.id||"").replace(/\s/g,"").replace(/(.{4})/g,"$1 ")}),foodListCopy:U,isUnifyPriceExp:e.checkUnifyPriceExpHit(n.exp_infos),showAfterPayAreaStyle:!!(N||F||H)},(function(){s.default.raptorSetMetric("MED".concat(o,"RenderSuccess"),1,{current:"detail"})})),t.next=55;break;case 49:t.prev=49,t.t0=t.catch(7),W=t.t0.code,K=t.t0.message,(Q=W)&&0!==Q?(e.alert({message:K}),s.default.raptorSetMetric("MED".concat(o,"APIRequestFailure"),1,{current:"detail",exp_code:Q,exp_msg:K||""})):e.alert({message:"网络服务异常，请稍后再试~"}),s.default.raptorSetMetric("MED".concat(o,"PageRenderFailure"),1,{current:"detail",exp_code:Q||-999,exp_msg:t.t0.msg||t.t0.message||t.t0||""});case 55:e.loading(!1),e.showGuide();case 57:case"end":return t.stop()}}),t,null,[[7,49]])})))()},checkUnifyPriceExpHit:function(e){if((e||[]).length<1)return!1;var t=e.findIndex((function(e){return 6===e.exp_type}));return!(t<0)&&"A"===e[t].exp_name},parsePhone:function(e){return e.indexOf("_")>-1?{prefix:e.split("_")[0],phone:e.split("_")[1]}:{prefix:86,phone:e}},loadHistoryStatus:function(){var e=this;return o(r().mark((function t(){var i,a,o;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.data.order_status_desc,"health"!==e.biz_line||!i||!i.hideStatusHistory){t.next=3;break}return t.abrupt("return");case 3:return e.loading(!0),t.prev=4,1===e.data.showMap&&e.setData({showMap:0,disableReload:!0}),t.next=8,B({order_view_id:e.view_id});case 8:a=t.sent,e.setData({orderHistoryStatus:a.status_list,historyShow:!0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(4),o=t.t0.message,e.alert({message:o,ok:function(){e.setData({showMap:e.mapSwtich,disableReload:!1})}});case 16:e.loading(!1);case 17:case"end":return t.stop()}}),t,null,[[4,12]])})))()},getSelfDeliveryArea:function(e,t){var i;return!e.self_delivery_area&&t?null:e.self_delivery_area||e.poi_info?(i=a(a({},e.self_delivery_area),e.poi_info),e.poi_info.poi_name&&(i=a(a({},i),{},{pick_no:e.order_operate_area.fst_desc})),i):null},getPoiMakingV10:function(e){var t=e.status_operate_area,i=void 0===t?{}:t,a=e.order_common_info,r=void 0===a?{}:a;return 3===i.status||120===r.status_code},getStatusOperateArea:function(e){if(e.status_operate_area)return e.status_operate_area;var t=e.order_status_desc,i=(t.time_detail||{}).time,a=void 0===i?0:i,r=Object.assign({},e.order_operate_area);return r.fst_desc=t.status_desc,r.operator_tip=t.status_desc,r.operator_time=a,r},loadOrderStatus:function(e){var t=arguments,i=this;return o(r().mark((function o(){var n,d,c,l,u,_,p,f,m,g,v,w,b,y,x,D,k,S,M,P,I,O,R,T,A,E,j,q,N,F,H,L,B,J,U,z,V,G,Y,W,K,Q,X,$,Z,ee,te,ie,ae,re,oe,ne,se,de,ce,le,ue,_e,pe,he,fe,me,ge,ve,we,be,ye,xe,De,ke,Se,Me;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return(!(t.length>1&&void 0!==t[1])||t[1])&&i.loading(!0),n=i.data.pageTokenMetric,r.prev=3,d=i.view_id,s.default.raptorSetMetric("MED".concat(n,"APIRequest"),1,{current:"status"}),r.next=8,i.onPreLoad({view_id:d});case 8:if(c=r.sent,i.pageMetricsHandler&&i.pageMetricsHandler.pointId&&i.pageMetricsHandler.add({step:"order_status"}),s.default.raptorSetMetric("MED".concat(n,"APIRequestSuccess"),1,{current:"status"}),s.default.raptorSetMetric("MED".concat(n,"PageRenderStart"),1,{current:"status"}),l=c.privacy_phone_info,u=void 0===l?{}:l,_=c.order_common_info,p=c.order_operate_area,f=c.treat_info,m=c.rider_info,g=c.order_status_desc,v=void 0===g?{}:g,w=c.rx_status_info_area,b=c.activity_coupon_share_info,y=c.medical_status_info_area,x=void 0===y?{}:y,D=c.medicineBetaPopBenefitInfo,k=void 0===D?"":D,S=(x||{}).modelMap||{},M=S.medical_insurance_pay_v2_refund_remind_model,P=void 0===M?"{}":M,b&&b.data&&JSON.parse(b.data),I="",w&&w.rx_status_info_map&&(O=w.rx_status_info_map,R=O.native_model,T=void 0===R?"[]":R,A=O.mach_model,E=void 0===A?"[]":A,j=JSON.parse(T),q=JSON.parse(E),j.forEach((function(e){var t=(e||{}).model_id;if(t&&"rp-steps-info"===t&&(I=JSON.parse(e.native_data)),t&&"rp-info"===t){var a={orderId:i.view_id,wm_poi_id:i.data.detailOrderInfo.wm_poi_id,poi_id_str:i.data.detailOrderInfo.poi_id_str,rx_status_info_area:w};i.setData({rpInfoMach:a})}})),q.length&&(N=JSON.parse(JSON.parse(q[0].model_data).template_data).orderSubStatusStreams.detail,H=(F=N||{}).action_content,L=void 0===H?"":H,B=F.action_url,J=void 0===B?"":B,i.setData({doctorAction:{action_content:L,action_url:J}}))),i.data.isWeb||(U=(x||{}).modelMap||{},(z=U.tab_model)&&(V=JSON.parse(z)||[]).length&&V.forEach((function(e){"order-detail-recommend-product"===e.model_id&&i.getDrugRecoModule()}))),i.handleAttentionHightlight(c.attention_info||{}),v.status_desc=v.status_desc.replace(/<.?highlight>/g,""),v.status_desc=v.status_desc.replace(/<time>|<\/time>/g,""),v.status_desc_yiyao=v.status_desc.replace(/，剩余/g,""),G=(G=new Date(1e3*_.delivery_time).getMinutes())<10?"0".concat(G):G,Y="".concat(new Date(1e3*_.delivery_time).getHours(),":").concat(G),W=null,K=!1,p&&p.fst_desc&&(_.delivery_time?W=p.fst_desc.split(/<.?highlight>/g):(W=p.fst_desc,K=!0)),Q=v.time_detail,$=(X=Q||{}).type,Z=X.time_detail_time,ee=void 0===Z?0:Z,$?(i.setData({operator_countdown_time:i.countDownTime(ee)}),ae=function e(){i.data.operator_time<=0?i.reload():(i.data.operator_time=i.data.operator_time-1,i.setData({operator_countdown_time:i.countDownTime(i.data.operator_time)}),i.countDownTimer=setTimeout((function(){e()}),1e3))},Q.time&&Q.time>0&&(i.countDownTimer=setTimeout((function(){ae()}),1e3))):(ie="",(te=ee/60)>60?(ie+="".concat(Math.floor(te/60),"小时"),ie+=te%60==0?"":"".concat(parseInt(te%60,10),"分钟")):ie="".concat(parseInt(ee/60,10),"分钟"),p.snd_desc=p.snd_desc.replace(/<highlight>|<\/highlight>/g,""),p.snd_desc=p.snd_desc.replace(/\{\}/g,"".concat(ie))),re=p.button_list,oe=re,re.length>3&&(p.show_button_list=re.slice(0,2),oe=p.show_button_list,p.more_button_list=re.slice(2,re.length)),(oe||[]).find((function(e){return 2010===e.code}))&&C({event_type:"view",val_bid:"b_waimai_ud633ryx_mv",val_lab:{poi_id:(0,h.default)(i.data.detailOrderInfo.wm_poi_id,i.data.detailOrderInfo.poi_id_str),order_id:i.view_id}}),ne="",se=_.pay_status,de=_.order_status,ce=_.show_map_flag,le=_.order_template_type,ue=_.use_privacy,i.order_status=de,_e=f.pay_for_another_tip,1!==se||1!==de&&9!==de?_e&&(ne=_e.desc&&i.splitFriendTips(_e.desc||"")):_e&&(ne=_e.desc||""),pe=e?i.data.showMap:ce,m&&(he=m.contact_way,fe=void 0===he?[]:he,me=m.self_logistics_platform,ge=void 0===me?{}:me,m.mt_delivery_icon=_.order_delivery_type_icon,ve=fe.filter((function(e){return 0===e.type})),m.resources=ve.map((function(e){return{type:7,target:e.phone}})),ge&&Object.keys(ge).length&&(ge.number_valid?m.express_number=ge.number.replace(/\s/g,"").replace(/(.{4})/g,"$1 "):m.express_number=ge.number,1===ge.express_type&&(m.isExpress=1))),we=i.getSelfDeliveryArea(c,!0),be=i.getStatusOperateArea(c),ye=JSON.parse(P||"{}"),xe=null,!i.data.betaMemberModalData)try{xe=k?JSON.parse(k):null}catch(e){s.default.catReportDrug("parse_beta_member_modal_data_error",JSON.stringify({e:e,medicineBetaPopBenefitInfo:k}),"error")}i.metricsFMP({drugMessageData:I,operator_time:Q&&Q.time?Q.time:0,order_operate_area:p,order_status_desc:v,order_common_info:_,attention_info:c.attention_info||null,rider_info:m||null,self_delivery_area:we,status_operate_area:be,isSelfDeliveryType:i.isSelfDeliveryType(le,we),poi_confirm_order:i.getPoiMakingV10(c),formatted_delivery_time:i.getFormattedDeliveryTime(c),refund_area:p.refund_area?p.refund_area:null,showMap:pe,statusData:{order_status:de,pay_status:se},privacy:a(a({},i.data.privacy),{},{usingPrivacy:ue}),attention_icon:(_e?_e.icon:null)||"https://p0.meituan.net/waimaiwxapp/2f9c48587790b32b2af41e16a59422419334.png",attention_desc:ne,privacy_phone_info:u,delivery_time:Y,rx_status_info_area:w,fstDesc:W,isSelfSend:K,medical_refund_remind_model:ye,showLogisticsInfo:p.fst_desc&&p.fst_desc.length>0&&_.sub_biz_type&&1===_.sub_biz_type||p.logistics_info&&p.logistics_info.packInfos&&p.logistics_info.packInfos.length>0||p.recipientAddressInfo&&_.sub_biz_type&&1===_.sub_biz_type,betaMemberModalData:xe},{key:"fst"},(function(){i.addDetailPagePoint(),s.default.raptorSetMetric("MED".concat(n,"RenderSuccess"),1,{current:"status"}),i.data.showMap&&i.getMapHeight(),ye.desc&&i.lxDrugRefundView(d)})),i.mapSwtich=ce,De=i.getEmotionArea(c),5===le&&i.showMedicineProgressMap(w)?i.setMedicineMapData(De):i.setMapData(De),r.next=60;break;case 54:r.prev=54,r.t0=r.catch(3),ke=r.t0.code,Se=r.t0.message,(Me=ke)&&0!==Me?(i.alert({message:Se}),s.default.raptorSetMetric("MED".concat(n,"APIRequestFailure"),1,{exp_code:Me||-1,exp_msg:Se||"",current:"status"})):i.alert({message:"网络服务异常，请稍后再试~"}),s.default.raptorSetMetric("MED".concat(n,"PageRenderFailure"),1,{current:"status",exp_code:Me||-999,exp_msg:r.t0.msg||r.t0.message||r.t0||""});case 60:i.metricsFMP({},{key:"fst"}),i.loading(!1),i.pageMetricsHandler&&i.pageMetricsHandler.pointId&&i.pageMetricsHandler.end();case 63:case"end":return r.stop()}}),o,null,[[3,54]])})))()},addDetailPagePoint:function(){u.globalData.orderDetailPageTime&&(u.Metrics.metrics.addPoint({step:"show_end",key:"order-detail-page-open",duration:Date.now()-(u.globalData.orderDetailPageTime||0)}),u.globalData.orderDetailPageTime=null)},onClickSearchMap:function(){if(this.data.self_delivery_area){var e=this.data.self_delivery_area,t=e.poi_latitude,i=e.poi_longitude,a=e.poi_name,r=e.poi_address;wx.openLocation({latitude:t/Math.pow(10,6),longitude:i/Math.pow(10,6),name:a,address:r})}},countDownTime:function(e){var t="";t+="".concat(Math.floor(e/60),":");var i=e%60;return i<10&&(i="0".concat(i)),t+=i},click_operate_area_button:function(e){var t=e.currentTarget.dataset||{},i=t.code,a=t.action,r=void 0===a?0:a,o=t.clickurl,n=t.subtitle,s=t.title;if(1001!==i&&2050!==i||!this.data.detailOrderInfo)if(2001===i||20011===i)C({event_type:"click",val_bid:"b_ebpq1809",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),custom:{order_id:this.view_id}}}),20011===i?(this.setData({drugShowSplitOrderDialog:!0,drugSplitDialogType:M}),this.lxDrugSplitDialogView&&this.lxDrugSplitDialogView({module_type:M})):this.onClick_pay(e);else if(2002===i||20021===i){if(C({event_type:"click",val_bid:"b_cko16jbn",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),custom:{order_id:this.view_id}}}),this.poiDelivery=1===r,(this.orderCanModify||1===r)&&"health"===this.biz_line)return void this.setData({showAddressModify:!0});20021===i?(this.setData({drugShowSplitOrderDialog:!0,drugSplitDialogType:P}),this.lxDrugSplitDialogView&&this.lxDrugSplitDialogView({module_type:P})):this.onClick_cancel()}else 2003===i||2027===i?this.onClick_appeal(e):2005===i?this.onClick_confirm():2007===i?this.onClick_cancelrefund(n):2009===i?this.onClick_appeal(e):2010===i?this.onClick_comment():2012===i?he({url:"/pages/index/index"}):2019===i?pe({url:"/sub-inner/refund-apply/refund-apply?view_id=".concat(this.view_id)}):2042===i?(C({event_type:"click",val_bid:"b_waimai_8w71rb5p_mc",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),order_id:this.view_id}}),this.navigateToAnotherPay()):5001===i?this.checkPrescriptionInfo():2040===i?this.modificationAddress():5101===i?(this._lxDrugRcordClick({button_code:i,order_id:this.view_id,order_status:this.order_status}),pe({url:o})):5102===i?(this._lxDrugRcordClick({button_code:i,order_id:this.view_id,order_status:this.order_status}),wx.navigateTo({url:o})):2061===i&&(this.lxHealthMemberBtnClick(s),this.handleHealthMemberCardJump(b.SOURCE_FROM_MAP.ORDER_INFO_BTN));else C({event_type:"click",val_bid:"b_i7w7piww",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),custom:{order_id:this.view_id}}}),this.onClickBuyAgain({currentTarget:{dataset:{id:this.view_id,poi:this.data.detailOrderInfo.wm_poi_id,poiIdStr:this.data.detailOrderInfo.poi_id_str,scheme:this.scheme}},sourcePage:"order-info",from:"sg-order-info"})},modificationAddress:function(){var e,t=(0,u.getStore)().getState(),i=t.wx,r=i.model,o=i.version,n=i.longitude,s=i.latitude,d=t.recipient,c=d.longitude,l=d.latitude,_=t.dev,p=_.uuid,h=_.env,f=t.user,v=f.token,w=f.user_id,b=a(a(a({},(e=(0,m.getTypeConst)("main").client_id,{client_version:g.VERSION,biz_id:1137,client_id:e,address_sdk_maf_key:"903cc72d-b954-4d2a-a273-d47c5ebea2ef",sdk_build_version:"1.0.8",address_sdk_version:"1.0.8",address_sdk_type:"wxapp",address_sdk_address_bean_version:"1.0.8",device_version:o,device_type:r})),{platform:13,partner:214,app:4,wm_dtype:r,fingerprint:""}),{longitude:c||n,latitude:l||s,actual_longitude:n,actual_latitude:s,env:h,user_id:w,uuid:p,login_token:v,login_token_type:0}),y=this.data.detailOrderInfo,x=void 0===y?{}:y,D={orderId:this.view_id,poiId:x.wm_poi_id,poi_id_str:x.poi_id_str};"/sub_address/address/pages/addressModify/addressModify?commonParams=".concat(JSON.stringify(b),"&extraParams=").concat(JSON.stringify(D),"&orderId=").concat(this.view_id,"&poiId=").concat(D.wm_poi_id,"&poi_id_str=").concat(D.poi_id_str)},closeAddressModify:function(){this.cancelOrder(),this.setData({showAddressModify:!1})},comfirmAddressModify:function(){this.poiDelivery?this.onClickContactPoi():this.modificationAddress(),this.setData({showAddressModify:!1})},checkPrescriptionInfo:function(){var e=this;return o(r().mark((function t(){var i,a,o,n,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.view_id,t.next=4,F({order_view_id:i});case 4:a=t.sent,o=(a||{}).rp_pic_urls,(n=void 0===o?[]:o).length>0&&wx.previewImage({current:n[0],urls:n,_mt:{sceneToken:"dj-fc16aa141fc2d132"}}),t.next=14;break;case 9:t.prev=9,t.t0=t.catch(0),t.t0.code,s=t.t0.msg,e.toast({message:s,textOK:"我知道了"});case 14:case"end":return t.stop()}}),t,null,[[0,9]])})))()},navigateToAnotherPay:function(){var e=this.view_id,t=(0,u.getStore)().getState().user,i=t.open_id,a=t.user_id;pe({url:"/pages/other-pay/other-pay?order_view_id=".concat(e,"&sponsor_open_id=").concat(i,"&sponsor_user_id=").concat(a,"&poi_id=").concat(this.wm_poi_id,"&poi_id_str=").concat(this.data.detailOrderInfo.poi_id_str||"","&anotherpay_source=fromorder&source_BU=").concat(this.source_BU)})},onClickHistory:function(){this.setData({historyShow:!1}),this.setData({showMap:this.mapSwtich,disableReload:!1})},clickMoreButton:function(){this.setData({showMoreButton:!this.data.showMoreButton})},onCheckPrivacyPolicy:function(){var e=this.data.privacy_phone_info.click_url;if(this.data.privacy_phone_info.click_url){if(this.data.isWeb&&"undefined"!=typeof top)return void(top.location.href=e);pe({url:"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&redirectUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1})}},onClickExpressId:function(e){var t=e.currentTarget.dataset.id;wx.setClipboardData({_mt:{sceneToken:"dj-f960f1cf9c26935b"},data:t})},onClickCopyViewID:function(e){var t=this,i=e.currentTarget.dataset.id,a=!0;wx.getSystemInfo({success:function(e){var r=e.SDKVersion.split(".");r[0]&&"1"===r[0]&&(a=!1),wx.setClipboardData({_mt:{sceneToken:"dj-f960f1cf9c26935b"},data:i,success:function(){a||t.toast({message:"订单号码已复制"})},fail:function(){a||(s.default.raptorSetMetric("orderInfo-copyOrderNum-fail",1,{msg:"订单号复制异常"}),t.toast({message:"订单号码复制失败"}))}})}})},getEmotionArea:function(e){var t=e.poi_info,i=e.user_info,a=e.rider_info,r=e.order_common_info,o=e.order_status_desc,n=e.rx_status_info_area,s=o.time_detail,d=o.distance_detail,c=o.status_desc,l=s||{},u=l.desc,_=void 0===u?"":u,p=l.formatted_time,h=void 0===p?"":p,f=l.desc_suffix,m=void 0===f?"":f,g=d||{},v=g.desc,w=void 0===v?"":v,b=g.distance,y=void 0===b?"":b,x=i||{},D=x.user_latitude,k=void 0===D?0:D,S=x.user_longitude,M=void 0===S?0:S,P=t||{},I=P.poi_latitude,C=void 0===I?0:I,O=P.poi_longitude,R=void 0===O?0:O,T=a||{},A=T.rider_latitude,E=void 0===A?0:A,j=T.rider_longitude,q=void 0===j?0:j,N={};return N.user_latitude=k,N.user_longitude=M,N.poi_latitude=C,N.poi_longitude=R,N.rider_latitude=E,N.rider_longitude=q,N.show_map_flag=r.show_map_flag,N.rider_arrive_time=_+h+m,N.rider_msg=w+y||c,N.status_desc=c.replace(/<.?highlight>/g,""),N.rx_status_info_area=n,N},showMedicineProgressMap:function(e){if(e&&e.status_stream&&e.status_stream.length>1){var t=e.status_stream;if(t[0].current_active||t[1].current_active)return!0}return!1},setMedicineMapData:function(e){var t=e.poi_latitude,i=e.poi_longitude;this.setData({mapdata:{longitude:i/1e6,latitude:t/1e6,scale:15}})},setMapData:function(e){var t=[];if(0!==e.poi_latitude&&(""!==e.status_desc?t.push({iconPath:"https://p1.meituan.net/waimaiwxapp/864c22d90daeaff8ca02642ab4d616d32953.png",width:40,height:53,longitude:e.poi_longitude/1e6,latitude:e.poi_latitude/1e6,callout:{content:e.status_desc,fontSize:12,bgColor:"#FFFFFF",color:"#333333",display:"ALWAYS",padding:15,borderRadius:53}}):t.push({iconPath:"https://p1.meituan.net/waimaiwxapp/864c22d90daeaff8ca02642ab4d616d32953.png",width:40,height:53,longitude:e.poi_longitude/1e6,latitude:e.poi_latitude/1e6})),0!==e.rider_latitude){var i=e.rider_msg;""!==e.rider_arrive_time&&(i+=" | ".concat(e.rider_arrive_time)),t.push({iconPath:"https://p1.meituan.net/waimaiwxapp/74cf95ba826110e0832123daa9597e3a5526.png",width:60,height:75,longitude:e.rider_longitude/1e6,latitude:e.rider_latitude/1e6,callout:{content:i,fontSize:12,bgColor:"#FFFFFF",color:"#333333",display:"ALWAYS",padding:15,borderRadius:75}})}0!==e.user_latitude&&t.push({iconPath:"https://p0.meituan.net/waimaiwxapp/11383e6132609cbeba204988c9caae753575.png",width:50,height:60,longitude:e.user_longitude/1e6,latitude:e.user_latitude/1e6});var a={};1===t.length?a={longitude:t[0].longitude,latitude:t[0].latitude,scale:15,markers:t}:t.length>=2&&(a={longitude:(t[0].longitude+t[1].longitude)/2,latitude:(t[0].latitude+t[1].latitude)/2,scale:12,markers:t}),this.setData({mapdata:a})},onClickMap:function(){getApp().mapdata=this.data.mapdata,pe({url:"../order-info/order-info-map"})},autoGoToDrugMessageBehind:function(){var e=this;return o(r().mark((function t(){var i,a,o,n,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i={trade_no:"",order_view_id:e.view_id},t.next=4,U(i);case 4:if(a=t.sent,a=JSON.parse(a),n=(o=a).pay_result_code,s=o.scheme,1!==n||!s){t.next=10;break}return t.next=10,e._toMedicineScheme(s);case 10:t.next=14;break;case 12:t.prev=12,t.t0=t.catch(0);case 14:case"end":return t.stop()}}),t,null,[[0,12]])})))()},reload:function(){var e=arguments,t=this;return o(r().mark((function i(){var a,o,n,d,c,l,u,_;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return a=e.length>0&&void 0!==e[0]&&e[0],e.length>1&&void 0!==e[1]?e[1]:"",t.orderCanModify=!1,t.countDownTimer&&clearTimeout(t.countDownTimer),t.popupCountDownTimer&&clearTimeout(t.popupCountDownTimer),i.next=7,t.loadOrderDetail();case 7:return i.next=9,y.default.isTradeSplitMatrixA(t.biz_line);case 9:if(!i.sent){i.next=13;break}return fe({url:"/sub_medicine_pages/medicine/pages/wmp/order/order-info/order-info?".concat((0,x.setQueryString)(t.__query,!1)),notNeedAdapter:!0}),i.abrupt("return");case 13:return 1!==t.auto_show_split_dialog||t.autoShowedSplitDialog||(t.setData({drugShowSplitOrderDialog:!0,drugSplitDialogType:M}),t.lxDrugSplitDialogView&&t.lxDrugSplitDialogView({module_type:M}),t.autoShowedSplitDialog=!0),i.next=16,t.loadOrderStatus(a);case 16:o=t.data.sharePopupValues||{},n=o.isActivityShow,void 0!==n&&n;try{d=t.data,c=d.order_operate_area,l=void 0===c?{}:c,u=d.detailOrderInfo,_=void 0===u?{}:u,(l.button_list||[]).forEach((function(e){2040===e.code&&(t.orderCanModify=!0),2042===e.code&&C({event_type:"view",val_bid:"b_waimai_8w71rb5p_mv",val_lab:{poi_id:(0,h.default)(_.wm_poi_id,_.poi_id_str),order_id:t.view_id}}),5101!==e.code&&5102!==e.code||t._lxDrugRcordView({button_code:e.code,order_id:t.view_id,order_status:t.order_status}),2061===e.code&&t.lxHealthMemberBtnView(e.title)}))}catch(e){s.default.catReportDrug("order-status-button-process-failed",JSON.stringify({e:e,buttonList:t.data.order_operate_area}),"error")}return i.next=20,k([t.loadShareCouponSwitch()]);case 20:case"end":return i.stop()}}),i)})))()},onUnload:function(){this.countDownTimer&&clearTimeout(this.countDownTimer),this.popupCountDownTimer&&clearTimeout(this.popupCountDownTimer)},onPullDownRefresh:function(){var e=this;return o(r().mark((function t(){var i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.loading(!0),t.prev=1,e.data.disableReload){t.next=5;break}return t.next=5,e.reload();case 5:t.next=11;break;case 7:t.prev=7,t.t0=t.catch(1),i=t.t0.message,e.toast({message:i});case 11:e.loading(!1),wx.stopPullDownRefresh();case 13:case"end":return t.stop()}}),t,null,[[1,7]])})))()},onShow:function(){O({c_id:"c_rthivpzx",val_lab:{custom:{order_id:this.view_id,poi_id:(0,h.default)(this.poi_id,this.poi_id_str)||-999,g_source:this.g_source}}}),this.reload(this.isHide,"onshow")},onHide:function(){this.isHide=!0,this.closeGuide()},onLoad:function(e){var t=e.view_id,r=e.order_id,o=e.from,s=e.poi_id,d=e.poi_id_str,c=e.g_source,l=e.auto_scheme,u=e.auto_show_split_dialog,_=i(e,D);this.pageComeFrom=o,this.view_id=t||"0",this.order_id=r,this.poi_id=s,this.poi_id_str=d,this.g_source=c,this.auto_scheme=l,this.auto_show_split_dialog=Number(u),this.autoShowedSplitDialog=!1,this.__query=a({view_id:t,order_id:r,from:o,poi_id:s,poi_id_str:d,g_source:c,auto_scheme:l,auto_show_split_dialog:u},_),"preview"===this.pageComeFrom&&this.autoGoToDrugMessageBehind(),this.pageMetricsHandler=this.startMetricsPoint("page_load_speed"),this.setData({order_id:r,view_id:t}),n.owlErrorManager.append({pageComponent:"order-info",action:"onLoad",extroInfo:{}}),this.medicineProcess(l)},medicineProcess:function(e){if(e)try{var t=decodeURIComponent(e);setTimeout((function(){pe({url:t})}),200)}catch(e){}},onPageScroll:function(e){var t=e.scrollTop;this.pageScrollY=t},getReportData:function(){return{cid:"c_hgowsqb"}},genPrivacyReqParam:function(e){var t=this.data,i=t.detailOrderInfo,a=t.rider_info,r=i.id,o=i.phone_list,n=i.recipient_phone,s=[];if(a){var d=a.contact_way;s=(void 0===d?[]:d).filter((function(e){return 0===e.type})).map((function(e){return{target:e.phone}}))}var c=(o||[]).map((function(e){return e.phone})),l=[(s[0]||{}).target],u="SHOPPER"===e?c:l;return{order_view_id:r,third_party_phone:JSON.stringify(u),user_phone:n}},onShareAppMessage:function(e){var t=this._onShareAppMessageFromActivityPop(e);if(t)return t;var i=this.pageName||"unknown",a=this.onShareAppDesc();return C({event_type:"click",val_bid:"b_waimai_7cxpvppn_mc",val_lab:{poi_id:(0,h.default)(this.data.detailOrderInfo.wm_poi_id,this.data.detailOrderInfo.poi_id_str),custom:{spu_id:"",sku_id:""}}}),{title:"超市便利，最快30分钟送达",path:"".concat(Z,"/pages/index/index?from=from_share_").concat(i),desc:a}},showGuide:function(){this.setData({isShowGuide:!0})},closeGuide:function(){this.setData({isShowGuide:!1})},splitFriendTips:function(e){var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:/([^<>]+)<bold>([^<>]+)<\/bold>([^<>]+)/,a=i.exec(e)||[],r=t(a,4),o=r[1],n=void 0===o?"":o,s=r[2],d=void 0===s?"你的好友":s,c=r[3],l=void 0===c?"":c;return{prefix:n,nickName:d,suffix:l}},onActionDrugRecordClick:function(){pe({url:this.data.doctorAction.action_url})},onPackFeeRuleClick:function(){this.setData({isShowFeeRule:!0})},onCloseFeeRule:function(){this.setData({isShowFeeRule:!1})},getDrugRecoModule:function(){var e=this;return o(r().mark((function t(){var i,a,o,n,d,c,l,u,_,p,h,f;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.data.detailOrderInfo,a=i.wm_poi_id,o=i.poi_id_str,n=i.foodlist,a&&o||s.default.catReportDrug("recommend_module-pass-no-poi_id",JSON.stringify({poi_id_str:o,wm_poi_id:a}),"error"),d=(n||[]).map((function(e){return{id:e.id,spu_id:e.spu_id}})),c={wm_poi_id:a,poi_id_str:o,recipient_address_longitude:e.recipientLongitude,recipient_address_latitude:e.recipientLatitude,order_skus:d,order_view_id:e.view_id},t.next=7,z(c);case 7:l=t.sent,u=[],l&&(_=JSON.parse(l),p=_.recommend_combos,(u=p||[]).length&&(u=u.map((function(e){var t="",i="",a=e.products,r=void 0===a?[]:a;return r.length&&(t=r.map((function(e){return e.spu_id})).join(","),i=r.map((function(e){return e.sku_id})).join(",")),Object.assign({spus:t,skus:i},e)})),h=(u.map((function(e){return(e.poi_Info||{}).poi_id_str}))||[]).join(","),f=u.map((function(e){return e.spus})).join(","),e.lxDrugRecommendModuleView(h,f,e.view_id),u.forEach((function(t){var i=t.products,a=void 0===i?[]:i;a.length&&a.forEach((function(t){var i=t.poi_id_str,a=t.spu_id,r=t.upc_code;e.lxDrugRecommendView(i,a,r,e.view_id)}))})))),e.setData({drugRecommendItems:u,showDrugRecomModule:!!u.length}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(0),console.error(t.t0);case 16:case"end":return t.stop()}}),t,null,[[0,13]])})))()},handleShowDrugMore:function(e){var t=this;return o(r().mark((function i(){var a,o,n,s,d,c,l,u,_,p;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return a=e.detail,o=a.poi,n=a.poistr,s=a.spu,d=a.sku,c=a.upc,i.prev=2,l={wm_poi_id:o,poi_id_str:n,spu_id:s,sku_id:d,upc_code:c,recipient_address_longitude:t.recipientLongitude,recipient_address_latitude:t.recipientLatitude},i.next=6,V(l);case 6:(u=i.sent)&&(_=u.product_cards,(p=void 0===_?[]:_).forEach((function(e,i){var a=e.kano_poi_label||{},r=a.poi_name_below,o=void 0===r?[]:r,n=a.delivery_type_tag,s=void 0===n?[]:n,d=(e.kano_spu_label||{}).durg_similar_icon_left_down,c=void 0===d?[]:d;o.length&&(e.poiScore=(0,f._getDrugLabelText)(o[0])),s.length&&(e.deliverTag=(0,f._getDrugLabelText)(s[0])),c.length&&(0,f._setDrugLabels)(c,e,"more");var l=e.scheme,u=e.spu_id,_=e.sku_id,p=e.poi_id_str,h=e.upc_code;l&&u&&_&&(e.buyNowScheme="".concat(l,"&spu_id=").concat(u,"&sku_id=").concat(_,"&need_add=1&auto_open_cart=true")),t.lxDrugMoreView(p,u,_,h,t.view_id,i)})),t.setData({recommendMoreCards:p,showDrugRecommendMore:!!p.length}),t.lxDrugRecommendMoreClick(n,s,c,t.view_id)),i.next=13;break;case 10:i.prev=10,i.t0=i.catch(2),console.error(i.t0);case 13:case"end":return i.stop()}}),i,null,[[2,10]])})))()},handleDrugJumpRecommend:function(e){var t=e.detail,i=t.scheme,a=t.sourceType,r=t.spu,o=t.upc,n=t.sku,s=t.skus,d=t.spus,c=t.products,l=void 0===c?[]:c,u=t.poistr,_=t.poischeme;if("drug_recommend_poi"===a)this.lxDrugRecommendPoiClick(u,this.view_id);else{if("drug_recommend_spu"===a)return _="".concat(_,"&spu_id=").concat(r,"&sku_id=").concat(n,"&need_add=1&auto_open_cart=true"),pe({url:_}),void this.lxDrugRecommendSpuClick(u,r,o,this.view_id);if("drug_recommend_buy_now"===a)return this.setDrugBuyNowFoods(l,_),void this.lxDrugRecommendBuylick(u,d,s,this.view_id)}i&&pe({url:i})},setDrugBuyNowFoods:function(e,t){var i=e.map((function(e){var t=e.name,i=e.sku_id,a=e.spu_id,r=e.spec,o=e.picture,n=e.tag;return{name:t,id:a,skus:[{spec:r,origin_price:e.single_standard_price,picture:o,tag:n,id:i,count:1,box_num:0,box_price:0}]}}));u.globalData.drugRecommendFoodlist={foodlist:i,scheme:t},this.onClickBuyAgain({isDrugRecommend:!0})},onClickDrugMore:function(e){var t=e.currentTarget.dataset,i=t.scheme,a=t.sku,r=t.spu,o=t.upc,n=t.spuindex,s=t.poistr;this.lxDrugMoreClick(s,r,a,o,this.view_id,n),i&&pe({url:i})},closeDrugRecommendMore:function(){this.setData({showDrugRecommendMore:!1,isShowMoreTitle:!0})},openLink:function(e){var t=e.currentTarget.dataset.link;this.lxDrugRefundClick(this.view_id),(0,d.refundTo)(t,{from:"orderInfo",order_view_id:this.view_id,trade_view_id:this.order_id,isMedicare:!0},(function(){}))},handleAttentionHightlight:function(e){var t=e.desc?e.desc.split(/<.?highlight>/g):[];this.setData({orderInfoTips:t})},clickLogisticsPhone:function(e){var t=e.detail.phone;this.showPhoneCall({phones:[t],texts:["物流客服：".concat(t)]})},tapCancelHandler:function(){this.setData({showNormalPayModal:!1}),this.onClick_cancel()},useNormalPay:function(e){var t=e.detail;try{this.setData({showNormalPayModal:!1}),this.onClick_pay({detail:t,noYbPay:1})}catch(e){this.alert({message:"支付失败"})}},onDrugSplitOrderDialogClose:function(e){var t=e.detail.from;this.setData({drugShowSplitOrderDialog:!1}),"cancel_btn"===t&&this.lxDrugSplitDialogCancelDialogClick&&this.lxDrugSplitDialogCancelDialogClick({button_module_type:this.data.drugSplitDialogType})},drugCancelOrderFromSplitOrderDialog:function(){this.setData({drugShowSplitOrderDialog:!1}),this.cancelOrder(3001),this.lxDrugSplitDialogCancelOrderClick&&this.lxDrugSplitDialogCancelOrderClick({order_id:(this.data.drugOrderPayBatchInfo.subViewIds||[]).join(",")})},drugPayOrderFromSplitOrderDialog:function(){this.setData({drugShowSplitOrderDialog:!1}),this.onClick_pay({detail:{x:0,y:0},split:1}),this.lxDrugSplitDialogPayOrderClick&&this.lxDrugSplitDialogPayOrderClick()},closeHealthMemberModal:function(e){var t=e.detail||{},i=t.from,a=t.lxLab,r=void 0===a?{}:a;"CLICK_BTN_CLOSE"===i&&this.lxHealthMemberModalCloseClick(r),this.setData({betaMemberModalData:null})},jumpToBetaFromModal:function(e){var t=e.detail||{},i=t.from,a=t.lxLab,r=void 0===a?{}:a;"CLICK_MODAL_BTN_JUMP"===i&&this.lxHealthMemberModalBtnClick(r),this.handleHealthMemberCardJump(b.SOURCE_FROM_MAP.ORDER_INFO_MODAL)},handleHealthMemberCardJump:function(e){var t=this;return o(r().mark((function i(){var a,o,n,d,c,l,u,_,p,h,f;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return"HALF",a=t.data.betaMemberModalData||{},o=a.activityLink,n=void 0===o?"/pages/index/index":o,d=a.appId,c=void 0===d?"wxa70c37c97684511f":d,l=String(b.PLATFORM_MAP.main)+String(e),u="".concat(n.includes("?")?"&":"?","source_from=").concat(l),_=n.includes("view_id")?"":"&view_id=".concat(t.view_id),p=String(n)+u+_,h="wxminiprogram://open?mode=".concat("HALF","&miniProgramId=").concat(c,"&path=").concat(encodeURIComponent(p)),i.prev=7,i.next=10,y.default.getDrugApp();case 10:f=i.sent,(0,f.openBetaMiniProgram)({url:h,fail:function(e){s.default.catReportDrug("health-member-jump-failed",JSON.stringify({e:e,url:h}),"error")}}),i.next=18;break;case 15:i.prev=15,i.t0=i.catch(7),s.default.catReportDrug("health-member-jump-error",JSON.stringify({e:i.t0,url:h}),"error");case 18:case"end":return i.stop()}}),i,null,[[7,15]])})))()}};(0,u.InitPage)(ae(_e(me),R,Q,oe((function(e){var t=e.poi;return{poi_id:t.id,poi_id_str:t.poi_id_str}})),_.default,p.default,re,K),null);
},{isPage:true,isComponent:true,currentFile:'package/order-info/order-info.js'});require("package/order-info/order-info.js");$gwx1_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_27 || [];
function gz$gwx1_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_27=true;
var x=['./package/order-info/order-info-map.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/order-info/order-info-map.wxml'] = [$gwx1_XC_27, './package/order-info/order-info-map.wxml'];else __wxAppCode__['package/order-info/order-info-map.wxml'] = $gwx1_XC_27( './package/order-info/order-info-map.wxml' );
	;__wxRoute = "package/order-info/order-info-map";__wxRouteBegin = true;__wxAppCurrentFile__="package/order-info/order-info-map.js";define("package/order-info/order-info-map.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../adapter/index.js"),e=require("../../pages/base.js"),t=require("../../utils/mix.js"),i={pageName:"order-info-map",data:{mapdata:null},onLoad:function(){this.setData({mapdata:getApp().mapdata}),this.loading(!1)},onUnload:function(){getApp().mapdata=null}};(0,a.InitPage)(t(i,e));
},{isPage:true,isComponent:true,currentFile:'package/order-info/order-info-map.js'});require("package/order-info/order-info-map.js");$gwx1_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_28 || [];
function gz$gwx1_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_28=true;
var x=['./package/other-pay/components/other-pay-skeleton/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/other-pay/components/other-pay-skeleton/index.wxml'] = [$gwx1_XC_28, './package/other-pay/components/other-pay-skeleton/index.wxml'];else __wxAppCode__['package/other-pay/components/other-pay-skeleton/index.wxml'] = $gwx1_XC_28( './package/other-pay/components/other-pay-skeleton/index.wxml' );
	;__wxRoute = "package/other-pay/components/other-pay-skeleton/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/other-pay/components/other-pay-skeleton/index.js";define("package/other-pay/components/other-pay-skeleton/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({options:{multipleSlots:!1},properties:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/other-pay/components/other-pay-skeleton/index.js'});require("package/other-pay/components/other-pay-skeleton/index.js");$gwx1_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_29 || [];
function gz$gwx1_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'dataIsLoaded']]])
Z([[7],[3,'dataIsLoaded']])
Z([3,'main-container'])
Z([3,'true'])
Z([[2,'==='],[[7],[3,'userRole']],[1,1]])
Z([3,'pay-role-card'])
Z([[2,'==='],[[6],[[7],[3,'status_info']],[3,'status']],[1,1]])
Z([[6],[[7],[3,'status_info']],[3,'main_desc_suffix']])
Z([[2,'==='],[[7],[3,'btnCode']],[1,2043]])
Z([[2,'==='],[[7],[3,'userRole']],[1,2]])
Z([3,'role-payer'])
Z(z[6])
Z([3,'pay-role-price'])
Z(z[7])
Z([[2,'==='],[[7],[3,'btnCode']],[1,2001]])
Z([[7],[3,'foodlist']])
Z([[7],[3,'index']])
Z([3,'pay-food-list'])
Z([[6],[[7],[3,'item']],[3,'attrInfo']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'original_price']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'original_price']],[[6],[[7],[3,'item']],[3,'price']]]])
Z(z[1])
Z([[2,'==='],[[7],[3,'btnCode']],[1,2044]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_29=true;
var x=['./package/other-pay/other-pay.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_29_1()
var fWR=e_[x[0]].j
var cXR=_v()
_(r,cXR)
if(_oz(z,0,e,s,gg)){cXR.wxVkey=1
var c1R=_n('otherPaySkeleton')
_(cXR,c1R)
}
_ic(x[1],e_,x[0],e,s,r,gg);
var hYR=_v()
_(r,hYR)
if(_oz(z,1,e,s,gg)){hYR.wxVkey=1
var o2R=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,4,e,s,gg)){l3R.wxVkey=1
var t5R=_n('view')
_rz(z,t5R,'class',5,e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,6,e,s,gg)){e6R.wxVkey=1
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,7,e,s,gg)){b7R.wxVkey=1
}
var o8R=_v()
_(t5R,o8R)
if(_oz(z,8,e,s,gg)){o8R.wxVkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
o8R.wxXCkey=1
_(l3R,t5R)
}
var a4R=_v()
_(o2R,a4R)
if(_oz(z,9,e,s,gg)){a4R.wxVkey=1
var x9R=_n('view')
_rz(z,x9R,'class',10,e,s,gg)
var o0R=_v()
_(x9R,o0R)
if(_oz(z,11,e,s,gg)){o0R.wxVkey=1
}
var fAS=_n('view')
_rz(z,fAS,'class',12,e,s,gg)
var cBS=_v()
_(fAS,cBS)
if(_oz(z,13,e,s,gg)){cBS.wxVkey=1
}
var hCS=_v()
_(fAS,hCS)
if(_oz(z,14,e,s,gg)){hCS.wxVkey=1
}
cBS.wxXCkey=1
hCS.wxXCkey=1
_(x9R,fAS)
o0R.wxXCkey=1
_(a4R,x9R)
}
var oDS=_v()
_(o2R,oDS)
var cES=function(lGS,oFS,aHS,gg){
var eJS=_n('view')
_rz(z,eJS,'class',17,lGS,oFS,gg)
var bKS=_v()
_(eJS,bKS)
if(_oz(z,18,lGS,oFS,gg)){bKS.wxVkey=1
}
var oLS=_v()
_(eJS,oLS)
if(_oz(z,19,lGS,oFS,gg)){oLS.wxVkey=1
}
bKS.wxXCkey=1
oLS.wxXCkey=1
_(aHS,eJS)
return aHS
}
oDS.wxXCkey=2
_2z(z,15,cES,e,s,gg,oDS,'item','index','{{index}}')
l3R.wxXCkey=1
a4R.wxXCkey=1
_(hYR,o2R)
}
var oZR=_v()
_(r,oZR)
if(_oz(z,20,e,s,gg)){oZR.wxVkey=1
var xMS=_v()
_(oZR,xMS)
if(_oz(z,21,e,s,gg)){xMS.wxVkey=1
}
xMS.wxXCkey=1
}
cXR.wxXCkey=1
cXR.wxXCkey=3
hYR.wxXCkey=1
oZR.wxXCkey=1
fWR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/other-pay/other-pay.wxml'] = [$gwx1_XC_29, './package/other-pay/other-pay.wxml'];else __wxAppCode__['package/other-pay/other-pay.wxml'] = $gwx1_XC_29( './package/other-pay/other-pay.wxml' );
	;__wxRoute = "package/other-pay/other-pay";__wxRouteBegin = true;__wxAppCurrentFile__="package/other-pay/other-pay.js";define("package/other-pay/other-pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../adapter/index.js"),n=require("../../api/analytics.js").manual_pv,i=require("./log.js"),a=require("../../pages/base.js"),s=require("../../utils/format-price.js"),c=require("../../constants.js").OPEN_ID,u=require("../../api/index.js"),d=u.getOtherPayOrder,_=u.pay,p=require("../../utils/mix.js"),l=require("../../utils/business/mtpay.js"),h=l.mtpay,f=l.isMtpay,m=require("./timeCounter.js"),g=require("../../api/wx.js").requestPayment,v=require("../../utils/get-poi-id.js"),w=o.wxAPI.redirectTo,b=o.wxAPI.reLaunch,x={isNotClicked:!0,OPEN_ID:"",userRole:1,data:{userRole:1,dataIsLoaded:!1,foodlist:[],btnCode:""},getSorceType:function(){var e="";switch(this.anotherpay_source){case"fromorder":e=1;break;case"fromorderlist":e=2;break;case"frompreview":e=3;break;case"fromcard":e=4}return e},onShow:function(){var e=this;return r(t().mark((function r(){var i,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n({c_id:"c_waimai_igqd4w6t",val_lab:{poi_id:v(e.poi_id,e.poi_id_str),custom:{type:e.userRole,source_type:e.getSorceType()}}}),1!==e.userRole){t.next=9;break}if(i=(0,o.getStore)().getState().user||{},!i.token){t.next=7;break}e.navigateToOrderInfo(),t.next=9;break;case 7:return(0,o.Login)({type:2,login_entry:13}),t.abrupt("return");case 9:return a=getApp(),t.next=12,e.loadAndRefresh(!0);case 12:e.lxLogViewBtn(e.data.button_list),"clickToPay"===a.afterLoginAction&&(a.afterLoginAction="",e.onClickPay());case 15:case"end":return t.stop()}}),r)})))()},onUnload:function(){this.countDownTimer&&clearTimeout(this.countDownTimer)},onLoad:function(e){var t={};Object.keys(e).forEach((function(r){var o=e[r];t[r]=o&&"null"!==o&&"undefined"!==o?decodeURIComponent(e[r]):""}));var r=t.poi_id,o=t.poi_id_str,n=void 0===o?"":o,i=t.order_view_id,a=t.sponsor_open_id,s=t.sponsor_user_id,c=t.anotherpay_source;wx.hideShareMenu(),this.poi_id=r,this.poi_id_str=n,this.order_view_id=i,this.sponsor_open_id=a,this.sponsor_user_id=s,this.anotherpay_source=c,this.OPEN_ID=this._getOpenId(),this.userRole=this.OPEN_ID===this.sponsor_open_id?1:2},_getOpenId:function(){var e="",t=(0,o.getStore)().getState().user;if(t&&t.open_id)e=t.open_id;else{var r=o.Storage.getStorageSync(c);r&&(e=r)}return e},lxLogViewBtn:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];t.forEach((function(t){switch(t.code){case 2043:e.lxLogGetOtherPayBtnView();break;case 2001:e.lxLogPayNowView();break;case 2044:e.lxLogGoIndexView()}}))},resolveDetailFoodlist:function(e){for(var t=e.length-1;t>-1;--t){var r=e[t],o=r.spec,n=r.attrs,i=[];o&&i.push(o),n&&n.length>0&&(i=i.concat(n.map((function(e){return e.value})))),r.attrInfo=i.join("+")}},_calculateFoodPrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];try{e.forEach((function(e){e._sub_original_price=s(Math.round(100*e.original_price)*e.count),void 0===e.sub_total&&(e.sub_total=s(Math.round(100*e.price)*e.count))}))}catch(e){console.error("计算商品原全价/现全价时出错",e)}},loadAndRefresh:function(n){var i=this;return r(t().mark((function a(){var s,c,u,_,p,l,h,f,m,g;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,i.countDownTimer&&clearTimeout(i.countDownTimer),s={open_id:i.OPEN_ID,current_open_id:i.OPEN_ID,order_view_id:i.order_view_id,sponsor_open_id:i.sponsor_open_id,sponsor_user_id:decodeURIComponent(i.sponsor_user_id||""),anotherpay_source:i.anotherpay_source},a.next=5,d(s);case 5:c=a.sent,u=c.status_info,_=c.foodlist,p=c.button_list,l=c.encrypted_user_id,i.encrypted_user_id=l,h="",f="",p&&p.length>0&&(h=p[0].code,f=p[0].title,u&&0===u.status&&2043===h&&(f=i.isNotClicked?f:"发给其它微信好友")),m=0,u&&u.time_detail&&(g=u.time_detail.time,(m=Number(g||900))&&(i.countDownTimeObj=i.countDownTimeToTime(m))),i.resolveDetailFoodlist(_),i._calculateFoodPrice(_),i.metricsFMP(e(e({userRole:i.userRole},c),{},{btnCode:h,btnText:f,countDownTimeObj:i.countDownTimeToTime(m),dataIsLoaded:!0,isNotClicked:i.isNotClicked}),{key:n?"fst":""},(function(){m&&(i.countDownTimeObj=i.countDownTimeToTime(m),i.startRemainingTimeTimer())})),i.error(),i.loading(!1),n||i.lxLogViewBtn(p),a.next=40;break;case 21:if(a.prev=21,a.t0=a.catch(0),i.loading(!1),!a.t0.code){a.next=38;break}a.t1=a.t0.code,a.next=1===a.t1?28:401===a.t1?31:33;break;case 28:return i.toast({message:a.t0.msg}),setTimeout((function(){b({url:"/pages/index/index"})}),500),a.abrupt("break",36);case 31:return(0,o.Login)({type:2,login_entry:13}),a.abrupt("break",36);case 33:return i.setData({dataIsLoaded:!0}),i.error({message:"啊哦，出错了，请重试",textOK:"重新加载",ok:function(){var e=r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.loadAndRefresh();case 2:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}()}),a.abrupt("break",36);case 36:a.next=40;break;case 38:i.setData({dataIsLoaded:!0}),i.error({message:"啊哦，出错了，请重试",textOK:"重新加载",ok:function(){var e=r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.loadAndRefresh();case 2:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}()});case 40:case"end":return a.stop()}}),a,null,[[0,21]])})))()},inviteOtherPay:function(){this.lxLogGetOtherPayBtnClick(),this.isNotClicked=!1},startRemainingTimeTimer:function(){var e=this;this.countDownTimer=setTimeout((function(){!function t(){var r=e.data.countDownTime||e.countDownTime;if(r&&!((r=e.countDownTimeToNumber(r))<=0)){var o=r-1>=0?r-1:0;if(o<=0)return e.loadAndRefresh(),void(e.countDownTimer&&clearTimeout(e.countDownTimer));e.setData({countDownTimeObj:e.countDownTimeToTime(o)}),e.countDownTimer=setTimeout((function(){t()}),1e3)}}()}),1e3)},countDownTimeToNumber:function(e){var t=e.split(":");return 60*Number(t[0])+Number(t[1])},goIndex:function(){this.lxLogGoIndexClick(),b({url:"/pages/index/index"})},onClickPay:function(n){var i=this;return r(t().mark((function a(){var s,c,u,d,p,l,m,v,w;return t().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(a.prev=0,i.loading(!0),n&&(c=n.detail,u=c.x,d=c.y,s="".concat(u,",").concat(d)),p=(0,o.getStore)().getState(),p.user.token){a.next=8;break}return i.loading(!1),i.navigateToLogin("clickToPay"),a.abrupt("return");case 8:return i.lxLogPayNowClick(),l={page_code:4,order_user_id:i.sponsor_user_id,wm_order_id_view:i.order_view_id,touchPoint:s},a.next=12,_(l);case 12:if(m=a.sent,i.loading(!1),!f(m)){a.next=17;break}return i.setData({mtpayFlag:!0},(function(){h(e(e({},m),{},{pay_success_url:"/pages/other-pay/other-pay?order_view_id=".concat(i.order_view_id,"&sponsor_open_id=").concat(i.sponsor_open_id,"&poi_id=").concat(i.poi_id,"&poi_id_str=").concat(i.poi_id_str,"&sponsor_user_id=").concat(i.sponsor_user_id,"&anotherpay_source=fromcard")}))})),a.abrupt("return");case 17:return a.next=19,g(m);case 19:return a.next=21,i.loadAndRefresh();case 21:a.next=39;break;case 23:if(a.prev=23,a.t0=a.catch(0),v=a.t0.code,w=a.t0.message,i.loading(!1),401!==v&&"401"!==v){a.next=32;break}i.navigateToLogin("clickToPay"),a.next=39;break;case 32:if(v){a.next=38;break}if("您已取消支付"!==w){a.next=36;break}return a.next=36,i.loadAndRefresh();case 36:a.next=39;break;case 38:i.alert({message:w,ok:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.loadAndRefresh();case 2:case"end":return t.stop()}}),r)})))()}});case 39:case"end":return a.stop()}}),a,null,[[0,23]])})))()},onClickInviteOther:function(){(0,o.getStore)().getState().user.token||this.navigateToLogin()},onShareAppMessage:function(){var e=this.encrypted_user_id?this.encrypted_user_id:this.sponsor_user_id;return{title:this.data.share_card_title?this.data.share_card_title:"Hi，你和我的距离只差一顿外卖 ~",path:"/".concat("package","/other-pay/other-pay?order_view_id=").concat(this.order_view_id,"&sponsor_open_id=").concat(this.sponsor_open_id,"&poi_id=").concat(this.poi_id,"&poi_id_str=").concat(this.poi_id_str,"&sponsor_user_id=").concat(e,"&anotherpay_source=fromcard&utm_source=16035")}},navigateToOrderInfo:function(){this.order_view_id&&this.poi_id&&this.sponsor_user_id&&1===this.userRole&&"fromcard"===this.anotherpay_source&&w({url:"/package/order-info/order-info?view_id=".concat(this.order_view_id,"&wm_poi_id=").concat(this.poi_id,"&poi_id=").concat(this.poi_id,"&poi_id_str=").concat(this.poi_id_str,"&sponsor_user_id=").concat(this.sponsor_user_id,"&share_coupon_pop=true&source_BU=").concat(this.source_BU),isPreLoad:!0})},navigateToLogin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";(0,o.Login)({type:2,login_entry:13,afterLoginAction:e})}};(0,o.InitPage)(p(x,a,i,m));
},{isPage:true,isComponent:true,currentFile:'package/other-pay/other-pay.js'});require("package/other-pay/other-pay.js");$gwx1_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_30 || [];
function gz$gwx1_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTapEvent'])
Z([3,'pack-fee-rule__wrap'])
Z([3,'product-item-wrap'])
Z([1,true])
Z(z[3])
Z([1,false])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'isMax']],[1,'calc( 80vh - 124rpx )'],[1,'auto']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'order']],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'==='],[[7],[3,'type']],[1,'order']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_30=true;
var x=['./package/pack-fee-rule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_30_1()
var fOS=_mz(z,'view',['catchTap',0,'class',1],[],e,s,gg)
var cPS=_mz(z,'scroll-view',['class',2,'enhanced',1,'scrollY',2,'showScrollbar',3,'style',4],[],e,s,gg)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,7,e,s,gg)){hQS.wxVkey=1
}
var oRS=_v()
_(cPS,oRS)
if(_oz(z,8,e,s,gg)){oRS.wxVkey=1
}
hQS.wxXCkey=1
oRS.wxXCkey=1
_(fOS,cPS)
_(r,fOS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pack-fee-rule/index.wxml'] = [$gwx1_XC_30, './package/pack-fee-rule/index.wxml'];else __wxAppCode__['package/pack-fee-rule/index.wxml'] = $gwx1_XC_30( './package/pack-fee-rule/index.wxml' );
	;__wxRoute = "package/pack-fee-rule/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pack-fee-rule/index.js";define("package/pack-fee-rule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{type:{type:String,value:"order"},list:{type:Array,value:[]},detail:{type:Object,value:{}}},data:{isMax:!1},lifetimes:{attached:function(){var e=wx.getSystemInfoSync(),t=.8*e.screenHeight,i=e.screenWidth/750,s=50*this.data.list.length,a="order"===this.data.type?(163+s+396)*i:(123+s+287)*i;this.setData({isMax:a>t})}},methods:{onCloseFeeRule:function(){this.triggerEvent("onCloseFeeRule",{})},catchTapEvent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'package/pack-fee-rule/index.js'});require("package/pack-fee-rule/index.js");$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./package/preview/caution.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var oTS=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oTS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/caution.wxml'] = [$gwx1_XC_31, './package/preview/caution.wxml'];else __wxAppCode__['package/preview/caution.wxml'] = $gwx1_XC_31( './package/preview/caution.wxml' );
	;__wxRoute = "package/preview/caution";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/caution.js";define("package/preview/caution.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../adapter/index.js"),e=require("../../utils/object-assign.js"),a=require("../../actions/purchase.js").setRecipient,s=require("../../weapp-redux/index.js").connect,i=require("../../utils/mix.js"),u=require("../../pages/base.js"),c={data:{selects:[],text:"",currentValue:"",focus:!1,placeholder:""},onInputCaution:function(t){var e=t.detail.value,a=this.data.currentValue;e.length>=50&&a.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"}),this.setData({currentValue:e})},onConfirmCaution:function(e){var s=e.detail.value,i=void 0===s?this.data.currentValue:s,u=i.replace(/\s+$/,""),c=(0,t.getStore)();u!==c.getState().purchase.caution&&c.dispatch(a({caution:i})),wx.navigateBack()},onClickCautionSelect:function(t){var a=this,s=t.currentTarget.dataset.item,i=this.data.currentValue;i.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"});var u=i.replace(/\s+$/,""),c="".concat(u," ").concat(s," ").slice(0,50),r={focus:!0};i!==c&&e(r,{currentValue:c,text:c}),this.setData(r),this.clearTimeout(this.cautionFocusTo),this.cautionFocusTo=this._setTimeout((function(){a.setData({focus:!0})}),500)},onLoad:function(){var a=(0,t.getStore)().getState().purchase.caution,s=getApp(),i=s.remark_field;s.remark_field=null;var u={currentValue:a,text:a,focus:!0};if(i){var c=i.customer_values,r=i.default_values,n=i.hint,o=i.detail_hint;e(u,{placeholder:o,hint:n,selects:c.concat(r).slice(0,6)})}this.setData(u),this.loading(!1)}};(0,t.InitPage)(i(c,s(),u));
},{isPage:true,isComponent:true,currentFile:'package/preview/caution.js'});require("package/preview/caution.js");$gwx1_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_32 || [];
function gz$gwx1_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-box'])
Z([a,[3,'coupon-container '],[[2,'?:'],[[2,'||'],[[7],[3,'noUse']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'valid']]]],[1,'no-use-gray'],[1,'']]])
Z([[2,'?:'],[[2,'||'],[[7],[3,'noUse']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'valid']]]],[1,''],[1,'onSelectCoupon']])
Z([3,'coupon-content'])
Z([[2,'==='],[[7],[3,'tplType']],[1,1]])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'couponType']]]],[1,3]])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'couponType']]]],[1,4]])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'couponType']]]],[1,1]])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'couponType']]]],[1,2]])
Z([[2,'==='],[[7],[3,'tplType']],[1,2]])
Z([[7],[3,'noUse']])
Z([[2,'!'],[[7],[3,'noUse']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'goods_coupon_discount_type']],[1,5]],[[2,'==='],[[7],[3,'buzLine']],[1,'shangou']]])
Z([3,'coupon-money'])
Z([3,'money'])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'coupon']],[3,'goods_coupon_discount_type']]]],[1,4]])
Z([[6],[[6],[[7],[3,'coupon']],[3,'discount']],[3,'xs']])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'coupon']],[3,'goods_coupon_discount_type']]]],[1,5]])
Z([[6],[[6],[[7],[3,'coupon']],[3,'money']],[3,'xs']])
Z([[2,'!=='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'coupon']],[3,'goods_coupon_discount_type']]]],[1,5]])
Z([3,'couponRuleSwitch'])
Z([3,'coupon-footer'])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'mutex_type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'mutex_type']],[1,3]])
Z([[6],[[7],[3,'coupon']],[3,'mutex_coupon_type']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'valid']]],[[6],[[7],[3,'coupon']],[3,'disable_descriptions']]],[[6],[[6],[[7],[3,'coupon']],[3,'disable_descriptions']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_32=true;
var x=['./package/preview/coupon-cash/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_32_1()
var aVS=_n('view')
_rz(z,aVS,'class',0,e,s,gg)
var eXS=_n('view')
_rz(z,eXS,'class',1,e,s,gg)
var oZS=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var x1S=_v()
_(oZS,x1S)
if(_oz(z,4,e,s,gg)){x1S.wxVkey=1
var c4S=_v()
_(x1S,c4S)
if(_oz(z,5,e,s,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(x1S,h5S)
if(_oz(z,6,e,s,gg)){h5S.wxVkey=1
}
var o6S=_v()
_(x1S,o6S)
if(_oz(z,7,e,s,gg)){o6S.wxVkey=1
}
var c7S=_v()
_(x1S,c7S)
if(_oz(z,8,e,s,gg)){c7S.wxVkey=1
}
c4S.wxXCkey=1
h5S.wxXCkey=1
o6S.wxXCkey=1
c7S.wxXCkey=1
}
var o2S=_v()
_(oZS,o2S)
if(_oz(z,9,e,s,gg)){o2S.wxVkey=1
var o8S=_v()
_(o2S,o8S)
if(_oz(z,10,e,s,gg)){o8S.wxVkey=1
}
var l9S=_v()
_(o2S,l9S)
if(_oz(z,11,e,s,gg)){l9S.wxVkey=1
}
o8S.wxXCkey=1
l9S.wxXCkey=1
}
var f3S=_v()
_(oZS,f3S)
if(_oz(z,12,e,s,gg)){f3S.wxVkey=1
}
var a0S=_n('view')
_rz(z,a0S,'class',13,e,s,gg)
var eBT=_n('view')
_rz(z,eBT,'class',14,e,s,gg)
var bCT=_v()
_(eBT,bCT)
if(_oz(z,15,e,s,gg)){bCT.wxVkey=1
var oDT=_v()
_(bCT,oDT)
if(_oz(z,16,e,s,gg)){oDT.wxVkey=1
}
oDT.wxXCkey=1
}
else if(_oz(z,17,e,s,gg)){bCT.wxVkey=2
}
else{bCT.wxVkey=3
var xET=_v()
_(bCT,xET)
if(_oz(z,18,e,s,gg)){xET.wxVkey=1
}
xET.wxXCkey=1
}
bCT.wxXCkey=1
_(a0S,eBT)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,19,e,s,gg)){tAT.wxVkey=1
}
tAT.wxXCkey=1
_(oZS,a0S)
x1S.wxXCkey=1
o2S.wxXCkey=1
f3S.wxXCkey=1
_(eXS,oZS)
var oFT=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,22,e,s,gg)){fGT.wxVkey=1
}
var cHT=_v()
_(oFT,cHT)
if(_oz(z,23,e,s,gg)){cHT.wxVkey=1
}
fGT.wxXCkey=1
cHT.wxXCkey=1
_(eXS,oFT)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,24,e,s,gg)){bYS.wxVkey=1
}
bYS.wxXCkey=1
_(aVS,eXS)
var tWS=_v()
_(aVS,tWS)
if(_oz(z,25,e,s,gg)){tWS.wxVkey=1
}
tWS.wxXCkey=1
_(r,aVS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/coupon-cash/index.wxml'] = [$gwx1_XC_32, './package/preview/coupon-cash/index.wxml'];else __wxAppCode__['package/preview/coupon-cash/index.wxml'] = $gwx1_XC_32( './package/preview/coupon-cash/index.wxml' );
	;__wxRoute = "package/preview/coupon-cash/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/coupon-cash/index.js";define("package/preview/coupon-cash/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{showAllLimit:{type:Boolean,value:!1,observer:function(e){this.setData({_showAllLimit:e})}},index:{type:Number,value:0},noUse:{type:Boolean,value:!1},tplType:{type:Number,value:1},couponType:{type:Number,value:0},activeID:{type:String,value:""},openProductCouponMutil:{type:Boolean,value:!1},coupon:{type:Object,value:{money:{zs:0,xs:0},discount:{zs:0,xs:0},title:"",price_limit:"",use_rule:"",poi_url:"",icon_url:"",poi_id:"",valid:!0,poicoupon_view_id:"",valid_time_desc:"有效期至2021.06.30",selected_coupon:!1,use_all_limit_list:[],valid_day:0,mutex_coupon_type:""}},buzLine:{type:String,value:""}},data:{_showAllLimit:!1},methods:{couponRuleSwitch:function(){var e=this.data._showAllLimit;this.setData({_showAllLimit:!e})},onSelectCoupon:function(){var e=this.data,o=e.coupon,t=e.noUse,i=e.couponType,l=e.activeID,n=e.openProductCouponMutil,u=e.index;if(!t&&o.valid){var p=null;p=3===i&&n?o.selected_coupon?"remove":"add":l===o.poicoupon_view_id?"remove":"add",this.triggerEvent("onSelectCashCoupon",{operate:p,coupon:o,noUse:t,type:i,index:u})}}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/coupon-cash/index.js'});require("package/preview/coupon-cash/index.js");$gwx1_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_33 || [];
function gz$gwx1_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'discount'])
Z([3,'onDiscountClick'])
Z([3,'discount-item'])
Z([[6],[[7],[3,'discount']],[3,'icon_url']])
Z([[2,'&&'],[[6],[[7],[3,'discount']],[3,'discount_items']],[[6],[[6],[[7],[3,'discount']],[3,'discount_items']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'spread']],[[6],[[7],[3,'discount']],[3,'discount_items']]],[[6],[[6],[[7],[3,'discount']],[3,'discount_items']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_33=true;
var x=['./package/preview/discount-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_33_1()
var oJT=_n('view')
_rz(z,oJT,'class',0,e,s,gg)
var oLT=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,3,e,s,gg)){lMT.wxVkey=1
}
var aNT=_v()
_(oLT,aNT)
if(_oz(z,4,e,s,gg)){aNT.wxVkey=1
}
lMT.wxXCkey=1
aNT.wxXCkey=1
_(oJT,oLT)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,5,e,s,gg)){cKT.wxVkey=1
}
cKT.wxXCkey=1
_(r,oJT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/discount-item/index.wxml'] = [$gwx1_XC_33, './package/preview/discount-item/index.wxml'];else __wxAppCode__['package/preview/discount-item/index.wxml'] = $gwx1_XC_33( './package/preview/discount-item/index.wxml' );
	;__wxRoute = "package/preview/discount-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/discount-item/index.js";define("package/preview/discount-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{discount:{type:Object,value:{}}},data:{spread:!1},methods:{onDiscountClick:function(){var t=(this.data.discount||{}).discount_items;t&&t.length&&this.setData({spread:!this.data.spread})}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/discount-item/index.js'});require("package/preview/discount-item/index.js");$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showScheme']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./package/preview/drug-cross-border/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var ePT=_v()
_(r,ePT)
if(_oz(z,0,e,s,gg)){ePT.wxVkey=1
}
ePT.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-cross-border/index.wxml'] = [$gwx1_XC_34, './package/preview/drug-cross-border/index.wxml'];else __wxAppCode__['package/preview/drug-cross-border/index.wxml'] = $gwx1_XC_34( './package/preview/drug-cross-border/index.wxml' );
	;__wxRoute = "package/preview/drug-cross-border/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-cross-border/index.js";define("package/preview/drug-cross-border/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../constants.js").CROSS_BORDER_STATUS;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{registrationInfo:{type:Object,value:null,observer:function(r){var s=(r||{}).status;this.setData({hasWriteCorssBorderInfo:[e.MANUAL_FILLED,e.REAL_NAME_AUTHORIZED].includes(s),showScheme:s!==e.REAL_NAME_AUTHORIZED})}}},data:{hasWriteCorssBorderInfo:!1,showArrow:!1},methods:{uploadRegistrarInfo:function(){this.triggerEvent("crossBorderSchemeClicked")}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-cross-border/index.js'});require("package/preview/drug-cross-border/index.js");$gwx1_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_35 || [];
function gz$gwx1_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tagData']])
Z([[6],[[7],[3,'tagData']],[3,'sub_tags']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_35=true;
var x=['./package/preview/drug-dynamic-tag/components/atom-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_35_1()
var oRT=_v()
_(r,oRT)
if(_oz(z,0,e,s,gg)){oRT.wxVkey=1
var xST=_v()
_(oRT,xST)
var oTT=function(cVT,fUT,hWT,gg){
var cYT=_n('sub-tag')
_rz(z,cYT,'tagData',3,cVT,fUT,gg)
_(hWT,cYT)
return hWT
}
xST.wxXCkey=4
_2z(z,1,oTT,e,s,gg,xST,'item','index','index')
}
oRT.wxXCkey=1
oRT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/atom-tag/index.wxml'] = [$gwx1_XC_35, './package/preview/drug-dynamic-tag/components/atom-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/atom-tag/index.wxml'] = $gwx1_XC_35( './package/preview/drug-dynamic-tag/components/atom-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/atom-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/atom-tag/index.js";define("package/preview/drug-dynamic-tag/components/atom-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}},tagSpace:{type:Number,value:4},lineSpace:{type:Number,value:4},isFirst:{type:Boolean,value:!1}},data:{alignmentMap:{0:"center",1:"flex-start",2:"flex-end"}},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/atom-tag/index.js'});require("package/preview/drug-dynamic-tag/components/atom-tag/index.js");$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.wxml'] = [$gwx1_XC_36, './package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.wxml'] = $gwx1_XC_36( './package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.js";define("package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}}},data:{},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.js'});require("package/preview/drug-dynamic-tag/components/sub-tag/image-tag/index.js");$gwx1_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_37 || [];
function gz$gwx1_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tagData']])
Z([3,'sub-tag-container'])
Z([a,[3,'background: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tagData']],[3,'type']],[1,2]],[1,'unset'],[[6],[[7],[3,'tagData']],[3,'tag_background']]],[3,'; margin-left: '],[[2,'*'],[[6],[[7],[3,'tagData']],[3,'left_space']],[1,2]],[3,'rpx; margin-right: '],[[2,'*'],[[6],[[7],[3,'tagData']],[3,'right_space']],[1,2]],[3,'rpx; padding: '],[[2,'*'],[[6],[[7],[3,'tagData']],[3,'vertical_padding']],[1,0]],[3,'rpx '],[[2,'*'],[[6],[[7],[3,'tagData']],[3,'horizontal_padding']],[1,2]],[3,'rpx; border-color: '],[[6],[[7],[3,'tagData']],[3,'border_color']],[3,';border-radius: '],[[2,'*'],[[6],[[6],[[7],[3,'tagData']],[3,'corner_radius']],[1,0]],[1,2]],[3,'rpx '],[[2,'*'],[[6],[[6],[[7],[3,'tagData']],[3,'corner_radius']],[1,1]],[1,2]],[3,'rpx '],[[2,'*'],[[6],[[6],[[7],[3,'tagData']],[3,'corner_radius']],[1,2]],[1,2]],[3,'rpx '],[[2,'*'],[[6],[[6],[[7],[3,'tagData']],[3,'corner_radius']],[1,3]],[1,2]],[3,'rpx; border-width: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tagData']],[3,'border_color']],[1,'transparent']],[1,0],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'tagData']],[3,'use_dynamic_border_width']],[1,1]],[[2,'*'],[[6],[[7],[3,'tagData']],[3,'border_width']],[1,1]],[1,1]]],[3,'rpx; border-style: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tagData']],[3,'border_color']],[1,'transparent']],[1,'none'],[1,'solid']],[3,';']])
Z([[2,'==='],[[6],[[7],[3,'tagData']],[3,'type']],[1,0]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'tagData']],[3,'type']],[1,1]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'tagData']],[3,'type']],[1,2]])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'tagData']],[3,'type']],[1,3]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_37=true;
var x=['./package/preview/drug-dynamic-tag/components/sub-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_37_1()
var a2T=_v()
_(r,a2T)
if(_oz(z,0,e,s,gg)){a2T.wxVkey=1
var t3T=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,3,e,s,gg)){e4T.wxVkey=1
var o8T=_n('text-tag')
_rz(z,o8T,'tagData',4,e,s,gg)
_(e4T,o8T)
}
var b5T=_v()
_(t3T,b5T)
if(_oz(z,5,e,s,gg)){b5T.wxVkey=1
var f9T=_n('image-tag')
_rz(z,f9T,'tagData',6,e,s,gg)
_(b5T,f9T)
}
var o6T=_v()
_(t3T,o6T)
if(_oz(z,7,e,s,gg)){o6T.wxVkey=1
var c0T=_n('line-tag')
_rz(z,c0T,'tagData',8,e,s,gg)
_(o6T,c0T)
}
var x7T=_v()
_(t3T,x7T)
if(_oz(z,9,e,s,gg)){x7T.wxVkey=1
var hAU=_n('long-text-tag')
_rz(z,hAU,'tagData',10,e,s,gg)
_(x7T,hAU)
}
e4T.wxXCkey=1
e4T.wxXCkey=3
b5T.wxXCkey=1
b5T.wxXCkey=3
o6T.wxXCkey=1
o6T.wxXCkey=3
x7T.wxXCkey=1
x7T.wxXCkey=3
_(a2T,t3T)
}
a2T.wxXCkey=1
a2T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/index.wxml'] = [$gwx1_XC_37, './package/preview/drug-dynamic-tag/components/sub-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/index.wxml'] = $gwx1_XC_37( './package/preview/drug-dynamic-tag/components/sub-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/sub-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/sub-tag/index.js";define("package/preview/drug-dynamic-tag/components/sub-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}}},data:{},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/sub-tag/index.js'});require("package/preview/drug-dynamic-tag/components/sub-tag/index.js");$gwx1_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_38 || [];
function gz$gwx1_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_38=true;
var x=['./package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.wxml'] = [$gwx1_XC_38, './package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.wxml'] = $gwx1_XC_38( './package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.js";define("package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}}},data:{},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.js'});require("package/preview/drug-dynamic-tag/components/sub-tag/line-tag/index.js");$gwx1_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_39 || [];
function gz$gwx1_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_39=true;
var x=['./package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.wxml'] = [$gwx1_XC_39, './package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.wxml'] = $gwx1_XC_39( './package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.js";define("package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}}},data:{},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.js'});require("package/preview/drug-dynamic-tag/components/sub-tag/long-text-tag/index.js");$gwx1_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_40 || [];
function gz$gwx1_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_40=true;
var x=['./package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_40_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.wxml'] = [$gwx1_XC_40, './package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.wxml'] = $gwx1_XC_40( './package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.js";define("package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{tagData:{type:Object,value:{}}},data:{},lifetimes:{attached:function(){},detached:function(){}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.js'});require("package/preview/drug-dynamic-tag/components/sub-tag/text-tag/index.js");$gwx1_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_41 || [];
function gz$gwx1_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'tagsInfo']],[3,'length']],[1,0]])
Z([3,'lineIndex'])
Z([3,'lineTag'])
Z([[12],[[6],[[7],[3,'module']],[3,'formatTag']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'tagsInfo']]],[[7],[3,'constraintWidth']]],[[2,'?:'],[[7],[3,'unsupported']],[[7],[3,'systemInfoProps']],[[7],[3,'systemInfo']]]],[[7],[3,'tagSpace']]],[[7],[3,'numberOfLines']]]])
Z([3,'index'])
Z([[2,'||'],[[2,'==='],[[7],[3,'numberOfLines']],[1,0]],[[2,'<'],[[7],[3,'lineIndex']],[[7],[3,'numberOfLines']]]])
Z([3,'atomIndex'])
Z([3,'atomTag'])
Z([[7],[3,'lineTag']])
Z(z[4])
Z([[2,'==='],[[7],[3,'atomIndex']],[1,0]])
Z([[7],[3,'lineSpace']])
Z([[7],[3,'atomTag']])
Z([[7],[3,'tagSpace']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_41=true;
var x=['./package/preview/drug-dynamic-tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_41_1()
var aFU=_v()
_(r,aFU)
if(_oz(z,0,e,s,gg)){aFU.wxVkey=1
var tGU=_v()
_(aFU,tGU)
var eHU=function(oJU,bIU,xKU,gg){
var fMU=_v()
_(xKU,fMU)
if(_oz(z,5,oJU,bIU,gg)){fMU.wxVkey=1
var cNU=_v()
_(fMU,cNU)
var hOU=function(cQU,oPU,oRU,gg){
var aTU=_mz(z,'atom-tag',['isFirst',10,'lineSpace',1,'tagData',2,'tagSpace',3],[],cQU,oPU,gg)
_(oRU,aTU)
return oRU
}
cNU.wxXCkey=4
_2z(z,8,hOU,oJU,bIU,gg,cNU,'atomTag','atomIndex','index')
}
fMU.wxXCkey=1
fMU.wxXCkey=3
return xKU
}
tGU.wxXCkey=4
_2z(z,3,eHU,e,s,gg,tGU,'lineTag','lineIndex','index')
}
aFU.wxXCkey=1
aFU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-dynamic-tag/index.wxml'] = [$gwx1_XC_41, './package/preview/drug-dynamic-tag/index.wxml'];else __wxAppCode__['package/preview/drug-dynamic-tag/index.wxml'] = $gwx1_XC_41( './package/preview/drug-dynamic-tag/index.wxml' );
	;__wxRoute = "package/preview/drug-dynamic-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-dynamic-tag/index.js";define("package/preview/drug-dynamic-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=wx.getSystemInfoSync(),t=!1;e||(t=!0),require("../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[],properties:{numberOfLines:{type:Number,value:1},constraintWidth:{type:Number,value:0},tagSpace:{type:Number,value:4},lineSpace:{type:Number,value:4},tagsInfo:{type:Array,value:[]},systemInfoProps:{type:Object,value:{system:""}}},data:{isIOS:!0,systemInfo:e,unsupported:t},methods:{},lifetimes:{ready:function(){}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-dynamic-tag/index.js'});require("package/preview/drug-dynamic-tag/index.js");$gwx1_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_42 || [];
function gz$gwx1_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'closeMedicarePop'])
Z([[7],[3,'mediPopShow']])
Z([3,'ins-spec'])
Z([3,'body'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'assetItems']])
Z([[7],[3,'index']])
Z([3,'ins-pay-list'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subItemList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subItemList']],[3,'length']],[1,0]]])
Z([3,'onMedicareClick'])
Z([[6],[[7],[3,'item']],[3,'itemDesc']])
Z([[6],[[7],[3,'item']],[3,'subItemList']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'MEDICARE']],[1,'onMedicareClick'],[1,'onNormalPayClick']])
Z([3,'ins-pay'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isDisable']],[1,'opacity: 0.4; pointer-events: none;'],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isDisable']]])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z(z[0])
Z([3,'closeAuth'])
Z([[7],[3,'authPopShow']])
Z(z[21])
Z([3,'onToastHide'])
Z([[6],[[7],[3,'toast']],[3,'message']])
Z([[6],[[7],[3,'toast']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_42=true;
var x=['./package/preview/drug-medicare/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_42_1()
var eVU=_mz(z,'picker-custom',['animate',0,'bind:close',1,'show',1],[],e,s,gg)
var bWU=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var oXU=_v()
_(bWU,oXU)
var xYU=function(f1U,oZU,c2U,gg){
var o4U=_n('view')
_rz(z,o4U,'class',9,f1U,oZU,gg)
var c5U=_v()
_(o4U,c5U)
if(_oz(z,10,f1U,oZU,gg)){c5U.wxVkey=1
var o6U=_mz(z,'async-double-channel-payment',['bind:onMedicareClick',11,'itemDesc',1,'subItemList',2],[],f1U,oZU,gg)
_(c5U,o6U)
}
else{c5U.wxVkey=2
var l7U=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],f1U,oZU,gg)
var a8U=_v()
_(l7U,a8U)
if(_oz(z,17,f1U,oZU,gg)){a8U.wxVkey=1
}
var t9U=_v()
_(l7U,t9U)
if(_oz(z,18,f1U,oZU,gg)){t9U.wxVkey=1
}
a8U.wxXCkey=1
t9U.wxXCkey=1
_(c5U,l7U)
}
c5U.wxXCkey=1
c5U.wxXCkey=3
_(c2U,o4U)
return c2U
}
oXU.wxXCkey=4
_2z(z,7,xYU,e,s,gg,oXU,'item','index','{{index}}')
_(eVU,bWU)
_(r,eVU)
var e0U=_mz(z,'picker-custom',['animate',19,'bind:close',1,'show',2],[],e,s,gg)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,22,e,s,gg)){bAV.wxVkey=1
}
bAV.wxXCkey=1
_(r,e0U)
var oBV=_mz(z,'toast',['bind:toastHide',23,'message',1,'show',2],[],e,s,gg)
_(r,oBV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/drug-medicare/index.wxml'] = [$gwx1_XC_42, './package/preview/drug-medicare/index.wxml'];else __wxAppCode__['package/preview/drug-medicare/index.wxml'] = $gwx1_XC_42( './package/preview/drug-medicare/index.wxml' );
	;__wxRoute = "package/preview/drug-medicare/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/drug-medicare/index.js";define("package/preview/drug-medicare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),s=e(require("../../../utils/business/errorInfoReport.js")),n=require("../../../api/index.js"),o=n.getChoosePayPage,c=n.checkMedicarePay,d=n.applyMedicareAuth,u=/^(\d{18}|\d{17}(x|X))$/;require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{medicareDataString:{type:String,value:""},medicarePoiId:{type:String,value:""},medicarePoiIdStr:{type:String,value:""}},data:{mediPopShow:!1,authPopShow:!1,decisionTitle:"",totalAmount:"",assetItems:[],medicareName:"",medicareID:"",toast:{show:!1}},methods:{getLXMedicalInsuranceDisplayType:function(e){var t=e.extra,a=e.subItemList;try{if("false"===JSON.parse(t).visible)return 0;var r=a.reduce((function(e,t){var a=JSON.parse(t.extra).mach_template_callback_info.medicare_insurance_info.jumpOutType;return e.add(a),e}),new Set),s={WX_APPLET:1,ALIPAY:2};return i(r).reduce((function(e,t){return e+(s[t]||0)}),0)}catch(e){return}},getChoosePay:function(){var e=this;return r(t().mark((function r(){var i,n,c,d,u,p,m,h,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.properties,n=i.medicareDataString,c=i.medicarePoiId,t.next=4,o({wm_poi_id:c,poi_id_str:e.properties.medicarePoiIdStr,data:JSON.parse(n||"{}")});case 4:d=t.sent,u=d.title,p=d.totalAmount,m=d.assetItems,l=m.map((function(t){"MEDICARE"===t.type&&(h=e.getLXMedicalInsuranceDisplayType(t));var r={};try{r=JSON.parse(t.extra)}catch(e){s.default.reportErrorInfo("MEDInsuranceParseFail",e.message)}return a(a({},t),{},{isDisable:"false"===r.visible,invisibleReason:r.invisibleReason})})),e.setData({decisionTitle:u,mediPopShow:!0,totalAmount:p,assetItems:l}),e.triggerEvent("recMedicare",{lxMedicalInsuranceDisplayType:h,lxkey:"decisionView"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),e.onNormalPayClick();case 14:case"end":return t.stop()}}),r,null,[[0,11]])})))()},checkMediPay:function(){var e=this;return r(t().mark((function a(){var r,i,s,n,o,d,u,p,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.properties,i=r.medicareDataString,s=r.medicarePoiId,e.report("CheckPayStart"),t.next=5,c({wm_poi_id:s,poi_id_str:e.properties.medicarePoiIdStr,data:JSON.parse(i||"{}")});case 5:n=t.sent,e.report("CheckPaySuccess"),o=n.id_no,d=n.name,u=n.need_auth,p=d||"",m=o||"",e.setData({mediPopShow:!1,medicareName:p,medicareID:m}),e.defaultName=p,e.defaultID=m,u?(e.setData({authPopShow:!0}),e.triggerEvent("recMedicare","authView")):e.triggerEvent("medicarePay"),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(0),e.report("CheckPayFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～");case 20:case"end":return t.stop()}}),a,null,[[0,16]])})))()},applyMediAuth:function(){var e=this;return r(t().mark((function a(){var r,i,s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.data,i=r.medicareID,s=r.medicareName,n={wm_poi_id:e.properties.medicarePoiId,name:s,identity_card_no:i,poi_id_str:e.properties.medicarePoiIdStr},e.report("AuthStart"),t.next=6,d(n);case 6:e.report("AuthSuccess"),e.setData({authPopShow:!1}),e.triggerEvent("medicarePay"),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(0),e.report("AuthFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～"),e.setData({medicareID:"",medicareName:""});case 16:case"end":return t.stop()}}),a,null,[[0,11]])})))()},onMedicareClick:function(e){var t=e.detail;this.checkMediPay();var a="number"==typeof t?t:void 0;this.triggerEvent("recMedicare",{pay_type:a,lxkey:"mPay"})},onNormalPayClick:function(){this.setData({mediPopShow:!1}),this.triggerEvent("normalPay")},closeMedicarePop:function(){this.setData({mediPopShow:!1})},closeAuth:function(){this.setData({authPopShow:!1})},onNameInput:function(e){var t=e.detail.value;this.setData({medicareName:t})},onIdCardInput:function(e){var t=e.detail.value;this.setData({medicareID:t}),this.isIdCardValid=u.test(t)},isUnchanged:function(){var e=this.data,t=e.medicareName,a=e.medicareID;return t===this.defaultName&&a===this.defaultID},onInputFocus:function(){this.isUnchanged()&&this.setData({medicareName:"",medicareID:""})},isInfoValid:function(){return this.data.medicareName?!!this.isIdCardValid||(this.toasts("请填写正确身份证号"),!1):(this.toasts("请填写姓名"),!1)},isInfoEmpty:function(){return!this.data.medicareName||!this.data.medicareID},submitAuth:function(){if(this.isUnchanged()&&!this.isInfoEmpty())return this.setData({authPopShow:!1}),void this.triggerEvent("medicarePay");this.isInfoValid()&&(this.applyMediAuth(),this.triggerEvent("recMedicare","auth"))},toasts:function(e){this.setData({toast:{show:!0,message:e}})},onToastHide:function(){this.setData({toast:{show:!1}})},report:function(e,t){s.default.raptorSetMetric("MED".concat("WX","MEDMedicare").concat(e),1,t?{exp_code:t.code||-999,exp_msg:t.message}:{})}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/drug-medicare/index.js'});require("package/preview/drug-medicare/index.js");$gwx1_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_43 || [];
function gz$gwx1_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'phoneCodeOptions']],[[2,'>'],[[6],[[7],[3,'phoneCodeOptions']],[3,'length']],[1,1]]])
Z([3,'onOpenFollowerTelPrefix'])
Z([[7],[3,'flowerPhonePrefix']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_43=true;
var x=['./package/preview/flower-phone/flower-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_43_1()
var oDV=_v()
_(r,oDV)
if(_oz(z,0,e,s,gg)){oDV.wxVkey=1
var fEV=_mz(z,'select-phone-prefix',['bindonOpenPrefixModal',1,'currPrefix',1,'needShowModal',2],[],e,s,gg)
_(oDV,fEV)
}
oDV.wxXCkey=1
oDV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = [$gwx1_XC_43, './package/preview/flower-phone/flower-phone.wxml'];else __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = $gwx1_XC_43( './package/preview/flower-phone/flower-phone.wxml' );
	;__wxRoute = "package/preview/flower-phone/flower-phone";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/flower-phone/flower-phone.js";define("package/preview/flower-phone/flower-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{flowerPhonePrefix:{type:String,value:86},phoneCodeOptions:{type:Array,value:[]},flowerPhone:{type:String,value:null,observer:function(e,n){e!==n&&(this.setData({flowerPhone:e,_flowerPhone:e}),this.triggerEvent("onFlowerMessageChange",{phone:e}))}},isFlowerFocus:{type:Boolean,value:!1}},data:{},methods:{onInputChange:function(e){var n=e.detail.value;this.setData({_flowerPhone:n})},onBlurPhone:function(e){var n=e.detail.value,o=this.data.flowerPhonePrefix,t=null,r=o?Number(o):"",a=0;switch(Number(r)){case 86:t=/\d{11}/,a=11;break;case 852:case 853:t=/\d{8}/,a=8;break;case 886:t=/\d{9}/,a=9;break;default:t=/\d{11}/,a=11}t.test(n)&&String(n).length===a||wx.showToast({title:"请输入正确的手机号",icon:"none"}),this.triggerEvent("onFlowerMessageChange",{phone:n})},onBlurMessage:function(e){this.triggerEvent("onFlowerMessageChange",{message:e.detail.value.slice(0,50)})},onInputMessage:function(e){e.detail.value.length>=50&&wx.showToast({title:"最多填写50字哦～",icon:"none"})},onOpenFollowerTelPrefix:function(){this.triggerEvent("_onOpenFollowerTelPrefix")}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/flower-phone/flower-phone.js'});require("package/preview/flower-phone/flower-phone.js");$gwx1_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_44 || [];
function gz$gwx1_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'new-dialog-content'])
Z([[2,'&&'],[[7],[3,'button_list']],[[6],[[7],[3,'button_list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_44=true;
var x=['./package/preview/new-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_44_1()
var hGV=_v()
_(r,hGV)
if(_oz(z,0,e,s,gg)){hGV.wxVkey=1
var oHV=_n('view')
_rz(z,oHV,'class',1,e,s,gg)
var oJV=_n('slot')
_(oHV,oJV)
var cIV=_v()
_(oHV,cIV)
if(_oz(z,2,e,s,gg)){cIV.wxVkey=1
}
cIV.wxXCkey=1
_(hGV,oHV)
}
hGV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/new-dialog/index.wxml'] = [$gwx1_XC_44, './package/preview/new-dialog/index.wxml'];else __wxAppCode__['package/preview/new-dialog/index.wxml'] = $gwx1_XC_44( './package/preview/new-dialog/index.wxml' );
	;__wxRoute = "package/preview/new-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/new-dialog/index.js";define("package/preview/new-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t={properties:{show:{type:Boolean,value:!1},readyEvent:{type:Boolean,value:!1},showClose:{type:Boolean,value:!0},button_list:{type:Array,value:[]},title:{type:String}},data:{},attached:function(){this.data.readyEvent&&this.triggerEvent("readyEvent")},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},submitAction:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("submitAction",e)}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(t);
},{isPage:false,isComponent:true,currentFile:'package/preview/new-dialog/index.js'});require("package/preview/new-dialog/index.js");$gwx1_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_45 || [];
function gz$gwx1_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([a,[3,'page-container-flex '],[[2,'?:'],[[7],[3,'inited']],[1,'show'],[1,'']],[3,' fst-root']])
Z([3,'jump-img'])
Z([3,'preview-page-content'])
Z([[7],[3,'isSupportSelfpick']])
Z(z[4])
Z([[7],[3,'isSelfpick']])
Z([3,'preview-block flex-column selfpick-info'])
Z([3,'selfpick-position-info flex-row'])
Z([[7],[3,'distance']])
Z(z[9])
Z([3,'flex-row selfpick-userinfo'])
Z([[7],[3,'selfpickClickable']])
Z([3,'onClickArrivalTime'])
Z([3,'flex-column'])
Z(z[2])
Z([3,'flex-row flex-center font-bold'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_code_options']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_code_options']],[3,'length']],[1,1]]])
Z([3,'onOpenSelfpickTelPrefix'])
Z([[7],[3,'selfpickTelPrefix']])
Z([1,false])
Z(z[2])
Z([3,''])
Z([a,[[2,'?:'],[[7],[3,'isSupportSelfpick']],[1,'compatiple-with-selfpick'],[1,'info-box']],[3,' preview-block']])
Z([a,[3,'user-info preview-addr-info '],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'address_type']],[1,1]],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'address_type']],[1,2]]],[1,'preview-addr-add'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'previewData']],[3,'address_type']],[1,1]])
Z([3,'onClickSelectAddr'])
Z([3,'have-address'])
Z([[6],[[7],[3,'previewData']],[3,'address_type']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_inter_code']],[[2,'!=='],[[2,'~'],[[2,'~'],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_inter_code']]]],[1,86]]])
Z(z[2])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[[6],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[3,'text']]],[[2,'==='],[[6],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[3,'style']],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'previewData']],[3,'address_type']],[1,2]])
Z(z[26])
Z([3,'address choose-address'])
Z(z[28])
Z(z[2])
Z([3,'true'])
Z([[2,'==='],[[6],[[7],[3,'previewData']],[3,'pre_order']],[1,1]])
Z(z[13])
Z([3,'arrive-info'])
Z(z[2])
Z(z[37])
Z([[2,'?:'],[[6],[[6],[[7],[3,'previewData']],[3,'expected_arrival_info']],[3,'clickable']],[1,'onClickArrivalTime'],[1,'']])
Z(z[40])
Z([[2,'&&'],[[7],[3,'poi_kano_label_info']],[[6],[[7],[3,'poi_kano_label_info']],[3,'drug_before_poi_name']]])
Z([[6],[[6],[[7],[3,'previewData']],[3,'expected_arrival_info']],[3,'select_view_time']])
Z([3,'arrive-time'])
Z([[6],[[6],[[7],[3,'previewData']],[3,'expected_arrival_info']],[3,'date_type_tip']])
Z(z[46])
Z([[6],[[6],[[7],[3,'previewData']],[3,'expected_arrival_info']],[3,'clickable']])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'previewData']],[3,'delivery_type_icon']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'previewData']],[3,'cross_border_type']],[1,1]],[[2,'==='],[[6],[[7],[3,'previewData']],[3,'cross_border_type']],[1,2]]]])
Z([[7],[3,'mach_patient_info']])
Z([[2,'>'],[[6],[[7],[3,'mach_patient_info']],[3,'length']],[1,0]])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'model_data_json']],[3,'template_id']],[1,'supermarket-order-drug-cross-border']])
Z([3,'crossBorderClick'])
Z([[6],[[7],[3,'item']],[3,'template_data_json']])
Z([3,'clickDrugTab'])
Z([3,'clickPatientTab'])
Z([3,'drugwx'])
Z(z[57])
Z([3,'wx_drug_preview'])
Z([3,'main,sub_meituan,sub_waimai'])
Z([3,'margin-bottom: 10rpx'])
Z([[6],[[6],[[7],[3,'item']],[3,'model_data_json']],[3,'template_id']])
Z([[7],[3,'isShowFlowerBlock']])
Z([3,'onOpenFollowerTelPrefix'])
Z([3,'onFlowerMessageChange'])
Z([[7],[3,'flowerPhone']])
Z([[7],[3,'flowerPhonePrefix']])
Z([[7],[3,'isFocusFlowerBlcok']])
Z([[6],[[6],[[7],[3,'previewData']],[3,'phone_field']],[3,'phone_code_options']])
Z([3,'b_waimai_iik9lyxa_mv'])
Z([[7],[3,'previewBlockLx']])
Z([a,[3,'preview-block '],[[2,'?:'],[[7],[3,'kano_tag_extension']],[1,'preview-block-drug'],[1,'']]])
Z([[7],[3,'kano_tag_extension']])
Z([a,[3,'preview-block-inner '],[[2,'?:'],[[7],[3,'kano_tag_extension']],[1,'preview-block-inner-drug'],[1,'']]])
Z([3,'order-header'])
Z(z[45])
Z([3,'drug-dynamic-tag'])
Z(z[45])
Z([[2,'!'],[[7],[3,'isUnifyPriceExp']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'poi_kano_label_info']]],[[2,'!'],[[6],[[7],[3,'poi_kano_label_info']],[3,'drug_before_poi_name']]]])
Z([3,'food-list'])
Z([[7],[3,'foodlistCopy']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'food-list-item'])
Z([3,'food-list-item-info'])
Z([[6],[[7],[3,'item']],[3,'food_label_url']])
Z([[7],[3,'isUnifyPriceExp']])
Z([[6],[[7],[3,'item']],[3,'attrInfo']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z(z[91])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'kano_label_info']],[[6],[[6],[[7],[3,'item']],[3,'kano_label_info']],[3,'drug_product_name_below']]])
Z(z[80])
Z([[6],[[6],[[7],[3,'item']],[3,'kano_label_info']],[3,'drug_product_name_below']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tags']],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'length']],[1,0]]])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'tags']])
Z(z[86])
Z([[6],[[7],[3,'tag']],[3,'content']])
Z([3,'food-list-item-price'])
Z(z[90])
Z([3,'unify-price-box'])
Z([[2,'!'],[[12],[[6],[[7],[3,'utils']],[3,'isEmptyObj']],[[5],[[6],[[7],[3,'item']],[3,'spot_price']]]]])
Z([3,'#FF3C26'])
Z([1,22])
Z([3,'bold'])
Z([1,32])
Z([[6],[[6],[[7],[3,'item']],[3,'spot_price']],[3,'total_spot_price']])
Z([3,'#BCBCBD'])
Z([1,20])
Z([[6],[[7],[3,'item']],[3,'total_original_price']])
Z([3,'line-through'])
Z(z[106])
Z(z[107])
Z(z[108])
Z(z[109])
Z(z[113])
Z([[6],[[7],[3,'item']],[3,'product_add_desc']])
Z([[2,'&&'],[[6],[[7],[3,'previewData']],[3,'foodlist']],[[2,'>'],[[6],[[6],[[7],[3,'previewData']],[3,'foodlist']],[3,'length']],[1,2]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'canAdd']],[[6],[[7],[3,'previewData']],[3,'foodlist']]],[[6],[[6],[[7],[3,'previewData']],[3,'foodlist']],[3,'length']]])
Z([3,'onClickAddFood'])
Z([3,'onClickDelFood'])
Z([[6],[[6],[[6],[[7],[3,'previewData']],[3,'foodlist']],[1,0]],[3,'count']])
Z([[6],[[6],[[6],[[7],[3,'previewData']],[3,'foodlist']],[1,0]],[3,'id']])
Z([1,0])
Z([3,'fee-list'])
Z([[6],[[7],[3,'previewData']],[3,'tax_info']])
Z([[6],[[6],[[7],[3,'previewData']],[3,'tax_info']],[3,'title']])
Z([[2,'!'],[[6],[[7],[3,'previewData']],[3,'isSGPoi']]])
Z([[6],[[7],[3,'previewData']],[3,'box_total_price']])
Z([[6],[[7],[3,'previewData']],[3,'packing_bag_fee']])
Z(z[90])
Z([3,'unify-fee-list-item'])
Z([[2,'?:'],[[6],[[7],[3,'previewData']],[3,'_show_fee_rule_modal']],[1,'onPackFeeRuleClick'],[1,'']])
Z([[6],[[7],[3,'previewData']],[3,'_show_fee_rule_modal']])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'previewData']],[3,'total_box_price']],[3,'original_total_order_box_price']],[[6],[[6],[[7],[3,'previewData']],[3,'total_box_price']],[3,'activity_total_order_box_price']]],[[2,'>'],[[6],[[6],[[7],[3,'previewData']],[3,'total_box_price']],[3,'original_total_order_box_price']],[1,0]]])
Z([[6],[[7],[3,'previewData']],[3,'_packing_total']])
Z([[2,'?:'],[[6],[[7],[3,'previewData']],[3,'_show_fee_rule_modal']],[1,'onPackFeeRuleClick'],[1,'']])
Z(z[137])
Z([3,'fee-list-item'])
Z([[2,'?:'],[[6],[[7],[3,'previewData']],[3,'_shipping_fee_rules_url']],[1,'onFeeRuleClick'],[1,'']])
Z([[6],[[7],[3,'previewData']],[3,'_shipping_fee_rules_url']])
Z([[2,'&&'],[[7],[3,'canAdd']],[[2,'==='],[[6],[[7],[3,'previewData']],[3,'_shipping_fee']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'wx_type']],[1,'sub_waimai']],[[2,'==='],[[7],[3,'wx_type']],[1,'web']]],[[2,'!=='],[[7],[3,'bizLine']],[1,'health']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'previewData']],[3,'biz_line']],[1,'shangou']],[[2,'==='],[[6],[[7],[3,'previewData']],[3,'price_optimization']],[1,1]]]],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'real_shipping_fee']],[1,'']]],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'real_shipping_fee']],[[6],[[7],[3,'previewData']],[3,'shipping_fee']]]])
Z([[6],[[7],[3,'previewData']],[3,'_shipping_fee']])
Z([[2,'||'],[[2,'!'],[[7],[3,'canAdd']]],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'discounts']],[[6],[[6],[[7],[3,'previewData']],[3,'discounts']],[3,'length']]],[[7],[3,'coupon_info']]],[[7],[3,'poi_coupon_info']]],[[7],[3,'shipping_coupon_info']]]])
Z([[2,'&&'],[[6],[[7],[3,'previewData']],[3,'promotion_detail']],[[6],[[6],[[7],[3,'previewData']],[3,'promotion_detail']],[3,'info']]])
Z([3,'promotion-detail'])
Z([[6],[[7],[3,'previewData']],[3,'promotion_detail']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'discounts']],[[6],[[6],[[7],[3,'previewData']],[3,'discounts']],[3,'length']]],[[2,'&&'],[[7],[3,'isDirectGoPreview']],[[2,'||'],[[6],[[7],[3,'previewData']],[3,'shipping_activity_preferential']],[[6],[[7],[3,'previewData']],[3,'box_activity_preferential']]]]])
Z([3,'discounts'])
Z([[6],[[7],[3,'previewData']],[3,'discounts']])
Z([[7],[3,'index']])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'price_optimization']],[1,1]],[[2,'!=='],[[6],[[7],[3,'previewData']],[3,'biz_line']],[1,'shangou']]])
Z([[6],[[7],[3,'item']],[3,'discounts_desc_scheme']])
Z([3,'discounts-item'])
Z(z[155])
Z([[6],[[7],[3,'item']],[3,'icon_url']])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isDirectGoPreview']],[[6],[[7],[3,'previewData']],[3,'box_activity_preferential']]],[[2,'-'],[[6],[[7],[3,'previewData']],[3,'box_total_price']],[[6],[[6],[[7],[3,'previewData']],[3,'box_activity_preferential']],[3,'actual_price']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!=='],[[7],[3,'bizLine']],[1,'health']],[[7],[3,'isInWaimaiAlipayMp']]],[[7],[3,'isDirectGoPreview']]],[[6],[[7],[3,'previewData']],[3,'shipping_activity_preferential']]],[[2,'-'],[[6],[[7],[3,'previewData']],[3,'_shipping_fee']],[[6],[[6],[[7],[3,'previewData']],[3,'shipping_activity_preferential']],[3,'actual_price']]]])
Z([[7],[3,'coupon_info']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'coupon_info']],[3,'usable']],[1,1]],[1,'onClickGrabCoupon'],[1,'']])
Z([3,'preview-row'])
Z([[2,'==='],[[6],[[7],[3,'coupon_info']],[3,'usable']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'coupon_info']],[3,'usable']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'coupon_info']],[3,'selected_coupon_view_id']],[1,'0']])
Z(z[2])
Z(z[37])
Z(z[2])
Z([[7],[3,'poi_coupon_info']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'poi_coupon_info']],[3,'usable']],[1,1]],[1,'onClickGrabPoiCoupon'],[1,'']])
Z(z[166])
Z([[2,'==='],[[6],[[7],[3,'poi_coupon_info']],[3,'usable']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'poi_coupon_info']],[3,'usable']],[1,1]])
Z(z[2])
Z([[7],[3,'shipping_coupon_info']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'shipping_coupon_info']],[3,'usable']],[1,1]],[1,'onClickGrabShippingCoupon'],[1,'']])
Z(z[166])
Z([[2,'==='],[[6],[[7],[3,'shipping_coupon_info']],[3,'usable']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'shipping_coupon_info']],[3,'usable']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'shipping_coupon_info']],[3,'selected_shipping_coupon_view_id']],[1,'0']])
Z(z[2])
Z(z[37])
Z(z[2])
Z([[2,'>'],[[6],[[7],[3,'previewData']],[3,'_discountCents']],[1,0]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'flowerPhonePrefix']]]],[1,86]],[[2,'==='],[[2,'~'],[[2,'~'],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_inter_code']]]],[1,86]]],[[2,'!'],[[7],[3,'flowerPhonePrefix']]]],[[2,'!'],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'phone_inter_code']]]])
Z([[10],[[7],[3,'privacy']]])
Z([3,'privacy-template'])
Z([3,'preview-block no-bottom-dist'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'pay_info']],[[2,'>'],[[6],[[7],[3,'pay_info']],[3,'length']],[1,1]]],[1,'onClickPayType'],[1,'']])
Z([3,'preview-row preview-row-border'])
Z([[2,'&&'],[[7],[3,'pay_info']],[[2,'>'],[[6],[[7],[3,'pay_info']],[3,'length']],[1,1]]])
Z([3,'onClickCaution'])
Z([a,[3,'preview-row '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'diners_option']],[[2,'>'],[[6],[[6],[[7],[3,'previewData']],[3,'diners_option']],[3,'length']],[1,0]]],[[2,'-'],[[2,'-'],[[7],[3,'preview']],[[7],[3,'row']]],[[7],[3,'border']]],[1,'']]])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'previewData']],[3,'diners_option']],[[2,'>'],[[6],[[6],[[7],[3,'previewData']],[3,'diners_option']],[3,'length']],[1,0]]])
Z([3,'onClickDinersOption'])
Z(z[166])
Z([a,[3,'preview-row-text-right preview-row-dinner-option ellipsis '],[[2,'?:'],[[7],[3,'diners_option_value']],[1,''],[1,'disabled']]])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'diners_option_value']]]],[[2,'==='],[[7],[3,'diners_count']],[1,99]]])
Z([[2,'!'],[[7],[3,'diners_option_value']]])
Z(z[2])
Z([[6],[[6],[[7],[3,'previewData']],[3,'bottom_module_info']],[3,'scheme_tips']])
Z([[6],[[7],[3,'item']],[3,'tip']])
Z([3,'height:0'])
Z([3,'onCloseSelfpickTelPrefix'])
Z([3,'onSelfpickTelPrefixTap'])
Z(z[19])
Z(z[20])
Z(z[20])
Z([[7],[3,'openSelfpickTelPrefix']])
Z([3,'onCloseFollowerTelPrefix'])
Z([3,'onFollowerTelPrefixTap'])
Z(z[70])
Z(z[20])
Z(z[20])
Z([[7],[3,'openFollowerTelPrefix']])
Z([[2,'&&'],[[7],[3,'tip']],[[2,'!='],[[7],[3,'payType']],[1,1]]])
Z(z[63])
Z([[6],[[7],[3,'previewData']],[3,'support_pay_by_friend']])
Z([[2,'==='],[[7],[3,'bizLine']],[1,'health']])
Z([3,'onClickSubmit'])
Z([a,[3,'footer '],[[2,'?:'],[[7],[3,'isIpx']],[1,'footer-ipx'],[1,'']]])
Z([3,'selfPay'])
Z(z[188])
Z([3,'clickRpCancel'])
Z(z[60])
Z([[7],[3,'rpDrugData']])
Z(z[62])
Z(z[63])
Z([3,'mach_drugwx-drug-e_prescription_dialog-style-1'])
Z([3,'onMedicarePay'])
Z([3,'onNormalPay'])
Z([3,'onRecMedicare'])
Z([3,'medicareCom'])
Z([[7],[3,'medicareDataString']])
Z([[7],[3,'medicarePoiId']])
Z([[7],[3,'medicarePoiIdStr']])
Z([[7],[3,'showDrugColdPopup']])
Z([3,'closeBottomDrugColdPopup'])
Z(z[63])
Z([[6],[[6],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[3,'dialog']],[3,'steps']])
Z([[6],[[6],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[3,'dialog']],[3,'desc']])
Z([[6],[[6],[[6],[[7],[3,'previewData']],[3,'order_delivery_extra_tip']],[3,'dialog']],[3,'title']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'show',[[7],[3,'addressSelectShow']]],[[8],'addresses',[[7],[3,'addresses']]]],[[8],'poi_id',[[7],[3,'poi_id']]]],[[8],'poi_id_str',[[7],[3,'poi_id_str']]]],[[8],'activeID',[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'address_info']],[[6],[[6],[[7],[3,'previewData']],[3,'address_info']],[3,'id']]]]],[[8],'hasUndoneAddr',[[7],[3,'hasUndoneAddr']]]],[[8],'canNotShippingAddr',[[7],[3,'canNotShippingAddr']]]],[[8],'wx_type',[[7],[3,'wx_type']]]])
Z([3,'picker-address'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'show',[[7],[3,'poiCouponModalShown']]],[[8],'poiCouponList',[[7],[3,'poiCouponList']]]],[[8],'openProductCouponMutil',[[7],[3,'openProductCouponMutil']]]],[[8],'isIpx',[[7],[3,'isIpx']]]],[[8],'poiHasSelected',[[7],[3,'poiHasSelected']]]],[[8],'activeID',[[2,'?:'],[[2,'!'],[[7],[3,'openProductCouponMutil']]],[[7],[3,'currShowCouponViewId']],[[7],[3,'tempPoicouponViewId']]]]],[[8],'bottom_tip',[[7],[3,'bottom_tip']]]],[[8],'buzLine',[[7],[3,'buzLine']]]],[[8],'drugActiveProductCouponViewId',[[7],[3,'drugActiveProductCouponViewId']]]],[[8],'tempPoicouponViewId',[[7],[3,'tempPoicouponViewId']]]],[[8],'drugPoiCouponMatrixA',[[7],[3,'drugPoiCouponMatrixA']]]])
Z([3,'picker-poi-coupon'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'show',[[7],[3,'shippingCouponModalShown']]],[[8],'openProductCouponMutil',[[7],[3,'openProductCouponMutil']]]],[[8],'isIpx',[[7],[3,'isIpx']]]],[[8],'activeID',[[7],[3,'tempShippingCoupnViewId']]]],[[8],'valid',[[2,'||'],[[2,'&&'],[[7],[3,'shippingCouponlist']],[[6],[[7],[3,'shippingCouponlist']],[3,'valid_coupons']]],[[4],[[5]]]]]],[[8],'invalid',[[2,'||'],[[2,'&&'],[[7],[3,'shippingCouponlist']],[[6],[[7],[3,'shippingCouponlist']],[3,'invalid_coupons']]],[[4],[[5]]]]]])
Z([3,'picker-shipping-coupon'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'show',[[7],[3,'couponModalShown']]],[[8],'activeID',[[6],[[7],[3,'coupon_info']],[3,'selected_coupon_view_id']]]],[[8],'disableReasons',[[7],[3,'couponDisableReasons']]]],[[8],'expires',[[7],[3,'expiredCoupons']]]],[[8],'expiresCount',[[7],[3,'expiredCouponCount']]]],[[8],'valid',[[2,'||'],[[2,'&&'],[[7],[3,'couponlist']],[[6],[[7],[3,'couponlist']],[3,'valid']]],[[4],[[5]]]]]],[[8],'invalid',[[2,'||'],[[2,'&&'],[[7],[3,'couponlist']],[[6],[[7],[3,'couponlist']],[3,'invalid']]],[[4],[[5]]]]]])
Z([3,'picker-coupon'])
Z([[10],[[7],[3,'arrivalTime']]])
Z([3,'arrival-time'])
Z([[10],[[7],[3,'dinnerOption']]])
Z([3,'option-picker'])
Z([[9],[[8],'picker',[[7],[3,'discountsDescScheme']]],[[8],'pickerShow',[[7],[3,'pickerShow']]]])
Z([3,'empty-picker'])
Z([[7],[3,'isShowFeeRule']])
Z([3,'onCloseFeeRule'])
Z([[6],[[7],[3,'previewData']],[3,'total_box_price']])
Z([[6],[[6],[[7],[3,'previewData']],[3,'total_box_price']],[3,'box_price_items']])
Z([3,'order'])
Z([3,'dialogSubmitAction'])
Z([[6],[[7],[3,'giftsDialogData']],[3,'button_list']])
Z([[7],[3,'showGiftsDialog']])
Z([[6],[[7],[3,'giftsDialogData']],[3,'title']])
Z([[6],[[7],[3,'giftsDialogData']],[3,'item_list']])
Z([3,'closeForbidSaleModal'])
Z([[7],[3,'missingfoods']])
Z([[7],[3,'showForbidSaleModal']])
Z([3,'以下商品无法购买，已从购物车移除'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_45=true;
var x=['./package/preview/preview.wxml','picker/address.wxml','picker/poi-coupon.wxml','picker/shipping-coupon.wxml','picker/coupon.wxml','picker/arrival-time/arrival-time.wxml','picker/option-picker.wxml','picker/empty-picker.wxml','privacy/privacy.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["jump-img"]=function(e,s,r,gg){
var z=gz$gwx1_XC_45_1()
var b=x[0]+':jump-img'
r.wxVkey=b
gg.f=$gdc(f_["./package/preview/preview.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_45_1()
var aLV=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var tMV=e_[x[0]].i
var eNV=e_[x[0]].j
_ai(tMV,x[1],e_,x[0],1,122)
_ai(tMV,x[2],e_,x[0],1,157)
_ai(tMV,x[3],e_,x[0],1,195)
_ai(tMV,x[4],e_,x[0],1,238)
_ai(tMV,x[5],e_,x[0],1,272)
_ai(tMV,x[6],e_,x[0],1,325)
_ai(tMV,x[7],e_,x[0],1,366)
_ai(tMV,x[8],e_,x[0],1,406)
_ic(x[9],e_,x[0],e,s,aLV,gg);
var oRV=_n('view')
_rz(z,oRV,'class',3,e,s,gg)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,4,e,s,gg)){fSV.wxVkey=1
}
var cTV=_v()
_(oRV,cTV)
if(_oz(z,5,e,s,gg)){cTV.wxVkey=1
}
var hUV=_v()
_(oRV,hUV)
if(_oz(z,6,e,s,gg)){hUV.wxVkey=1
var oXV=_n('view')
_rz(z,oXV,'class',7,e,s,gg)
var lYV=_n('view')
_rz(z,lYV,'class',8,e,s,gg)
var aZV=_v()
_(lYV,aZV)
if(_oz(z,9,e,s,gg)){aZV.wxVkey=1
}
var t1V=_v()
_(lYV,t1V)
if(_oz(z,10,e,s,gg)){t1V.wxVkey=1
}
aZV.wxXCkey=1
t1V.wxXCkey=1
_(oXV,lYV)
var e2V=_n('view')
_rz(z,e2V,'class',11,e,s,gg)
var b3V=_v()
_(e2V,b3V)
if(_oz(z,12,e,s,gg)){b3V.wxVkey=1
var o4V=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
var x5V=_v()
_(o4V,x5V)
var o6V=_oz(z,15,e,s,gg)
var f7V=_gd(x[0],o6V,e_,d_)
if(f7V){
var c8V={}
var cur_globalf=gg.f
x5V.wxXCkey=3
f7V(c8V,c8V,x5V,gg)
gg.f=cur_globalf
}
else _w(o6V,x[0],1,2837)
_(b3V,o4V)
}
else{b3V.wxVkey=2
}
var h9V=_n('view')
_rz(z,h9V,'class',16,e,s,gg)
var o0V=_v()
_(h9V,o0V)
if(_oz(z,17,e,s,gg)){o0V.wxVkey=1
var cAW=_mz(z,'select-phone-prefix',['bindonOpenPrefixModal',18,'currPrefix',1,'needShowModal',2],[],e,s,gg)
_(o0V,cAW)
}
var oBW=_v()
_(h9V,oBW)
var lCW=_oz(z,21,e,s,gg)
var aDW=_gd(x[0],lCW,e_,d_)
if(aDW){
var tEW={}
var cur_globalf=gg.f
oBW.wxXCkey=3
aDW(tEW,tEW,oBW,gg)
gg.f=cur_globalf
}
else _w(lCW,x[0],1,3530)
o0V.wxXCkey=1
o0V.wxXCkey=3
_(e2V,h9V)
b3V.wxXCkey=1
_(oXV,e2V)
_(hUV,oXV)
}
else{hUV.wxVkey=2
var eFW=_n('view')
_rz(z,eFW,'class',23,e,s,gg)
var xIW=_n('view')
_rz(z,xIW,'class',24,e,s,gg)
var oJW=_v()
_(xIW,oJW)
if(_oz(z,25,e,s,gg)){oJW.wxVkey=1
var cLW=_mz(z,'view',['bindtap',26,'class',1,'data-address-type',2],[],e,s,gg)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,29,e,s,gg)){hMW.wxVkey=1
}
var oNW=_v()
_(cLW,oNW)
var cOW=_oz(z,30,e,s,gg)
var oPW=_gd(x[0],cOW,e_,d_)
if(oPW){
var lQW={}
var cur_globalf=gg.f
oNW.wxXCkey=3
oPW(lQW,lQW,oNW,gg)
gg.f=cur_globalf
}
else _w(cOW,x[0],1,5201)
hMW.wxXCkey=1
_(oJW,cLW)
var fKW=_v()
_(oJW,fKW)
if(_oz(z,31,e,s,gg)){fKW.wxVkey=1
}
fKW.wxXCkey=1
}
else if(_oz(z,32,e,s,gg)){oJW.wxVkey=2
var aRW=_mz(z,'view',['bindtap',33,'class',1,'data-address-type',2],[],e,s,gg)
var tSW=_v()
_(aRW,tSW)
var eTW=_oz(z,36,e,s,gg)
var bUW=_gd(x[0],eTW,e_,d_)
if(bUW){
var oVW={}
var cur_globalf=gg.f
tSW.wxXCkey=3
bUW(oVW,oVW,tSW,gg)
gg.f=cur_globalf
}
else _w(eTW,x[0],1,6099)
_(oJW,aRW)
}
else{oJW.wxVkey=3
}
oJW.wxXCkey=1
_(eFW,xIW)
var bGW=_v()
_(eFW,bGW)
if(_oz(z,38,e,s,gg)){bGW.wxVkey=1
var xWW=_mz(z,'view',['bindtap',39,'class',1],[],e,s,gg)
var oXW=_v()
_(xWW,oXW)
var fYW=_oz(z,41,e,s,gg)
var cZW=_gd(x[0],fYW,e_,d_)
if(cZW){
var h1W={}
var cur_globalf=gg.f
oXW.wxXCkey=3
cZW(h1W,h1W,oXW,gg)
gg.f=cur_globalf
}
else _w(fYW,x[0],1,7364)
_(bGW,xWW)
}
else{bGW.wxVkey=2
var o2W=_mz(z,'view',['bindtap',43,'class',1],[],e,s,gg)
var c3W=_v()
_(o2W,c3W)
if(_oz(z,45,e,s,gg)){c3W.wxVkey=1
}
else{c3W.wxVkey=2
var l5W=_v()
_(c3W,l5W)
if(_oz(z,46,e,s,gg)){l5W.wxVkey=1
}
l5W.wxXCkey=1
}
var a6W=_n('view')
_rz(z,a6W,'class',47,e,s,gg)
var t7W=_v()
_(a6W,t7W)
if(_oz(z,48,e,s,gg)){t7W.wxVkey=1
}
var e8W=_v()
_(a6W,e8W)
if(_oz(z,49,e,s,gg)){e8W.wxVkey=1
}
t7W.wxXCkey=1
e8W.wxXCkey=1
_(o2W,a6W)
var o4W=_v()
_(o2W,o4W)
if(_oz(z,50,e,s,gg)){o4W.wxVkey=1
var b9W=_v()
_(o4W,b9W)
var o0W=_oz(z,51,e,s,gg)
var xAX=_gd(x[0],o0W,e_,d_)
if(xAX){
var oBX={}
var cur_globalf=gg.f
b9W.wxXCkey=3
xAX(oBX,oBX,b9W,gg)
gg.f=cur_globalf
}
else _w(o0W,x[0],1,8473)
}
c3W.wxXCkey=1
o4W.wxXCkey=1
_(bGW,o2W)
}
var oHW=_v()
_(eFW,oHW)
if(_oz(z,52,e,s,gg)){oHW.wxVkey=1
}
bGW.wxXCkey=1
oHW.wxXCkey=1
_(hUV,eFW)
}
var fCX=_v()
_(oRV,fCX)
var cDX=function(oFX,hEX,cGX,gg){
var lIX=_v()
_(cGX,lIX)
if(_oz(z,54,oFX,hEX,gg)){lIX.wxVkey=1
var aJX=_v()
_(lIX,aJX)
if(_oz(z,55,oFX,hEX,gg)){aJX.wxVkey=1
var tKX=_mz(z,'drug-cross-border',['bind:crossBorderSchemeClicked',56,'registrationInfo',1],[],oFX,hEX,gg)
_(aJX,tKX)
}
var eLX=_mz(z,'mach-custom-container',['bind:click',58,'bind:confirm',1,'biz',2,'machData',3,'moduleId',4,'packageType',5,'styles',6,'templateId',7],[],oFX,hEX,gg)
_(lIX,eLX)
aJX.wxXCkey=1
aJX.wxXCkey=3
}
lIX.wxXCkey=1
lIX.wxXCkey=3
return cGX
}
fCX.wxXCkey=4
_2z(z,53,cDX,e,s,gg,fCX,'item','index','')
var oVV=_v()
_(oRV,oVV)
if(_oz(z,66,e,s,gg)){oVV.wxVkey=1
var bMX=_mz(z,'flower-phone',['bind:_onOpenFollowerTelPrefix',67,'bind:onFlowerMessageChange',1,'flowerPhone',2,'flowerPhonePrefix',3,'isFlowerFocus',4,'phoneCodeOptions',5],[],e,s,gg)
_(oVV,bMX)
}
var oNX=_mz(z,'lx-expose',['bid',73,'lab',1],[],e,s,gg)
var xOX=_n('view')
_rz(z,xOX,'class',75,e,s,gg)
var oPX=_v()
_(xOX,oPX)
if(_oz(z,76,e,s,gg)){oPX.wxVkey=1
}
var fQX=_n('view')
_rz(z,fQX,'class',77,e,s,gg)
var eZX=_n('view')
_rz(z,eZX,'class',78,e,s,gg)
var b1X=_v()
_(eZX,b1X)
if(_oz(z,79,e,s,gg)){b1X.wxVkey=1
var x3X=_mz(z,'dynamic-tag',['class',80,'tagsInfo',1],[],e,s,gg)
_(b1X,x3X)
}
else if(_oz(z,82,e,s,gg)){b1X.wxVkey=2
}
var o2X=_v()
_(eZX,o2X)
if(_oz(z,83,e,s,gg)){o2X.wxVkey=1
}
b1X.wxXCkey=1
b1X.wxXCkey=3
o2X.wxXCkey=1
_(fQX,eZX)
var o4X=_n('view')
_rz(z,o4X,'class',84,e,s,gg)
var c6X=_v()
_(o4X,c6X)
var h7X=function(c9X,o8X,o0X,gg){
var aBY=_n('view')
_rz(z,aBY,'class',87,c9X,o8X,gg)
var eDY=_n('view')
_rz(z,eDY,'class',88,c9X,o8X,gg)
var bEY=_v()
_(eDY,bEY)
if(_oz(z,89,c9X,o8X,gg)){bEY.wxVkey=1
}
var oFY=_v()
_(eDY,oFY)
if(_oz(z,90,c9X,o8X,gg)){oFY.wxVkey=1
var oHY=_v()
_(oFY,oHY)
if(_oz(z,91,c9X,o8X,gg)){oHY.wxVkey=1
}
var fIY=_v()
_(oFY,fIY)
if(_oz(z,92,c9X,o8X,gg)){fIY.wxVkey=1
}
oHY.wxXCkey=1
fIY.wxXCkey=1
}
else{oFY.wxVkey=2
var cJY=_v()
_(oFY,cJY)
if(_oz(z,93,c9X,o8X,gg)){cJY.wxVkey=1
var hKY=_v()
_(cJY,hKY)
if(_oz(z,94,c9X,o8X,gg)){hKY.wxVkey=1
var oLY=_mz(z,'dynamic-tag',['class',95,'tagsInfo',1],[],c9X,o8X,gg)
_(hKY,oLY)
}
hKY.wxXCkey=1
hKY.wxXCkey=3
}
cJY.wxXCkey=1
cJY.wxXCkey=3
}
var xGY=_v()
_(eDY,xGY)
if(_oz(z,97,c9X,o8X,gg)){xGY.wxVkey=1
var cMY=_v()
_(xGY,cMY)
var oNY=function(aPY,lOY,tQY,gg){
var bSY=_n('tag')
_rz(z,bSY,'content',101,aPY,lOY,gg)
_(tQY,bSY)
return tQY
}
cMY.wxXCkey=4
_2z(z,99,oNY,c9X,o8X,gg,cMY,'tag','index','{{item.id}}')
}
bEY.wxXCkey=1
oFY.wxXCkey=1
oFY.wxXCkey=3
xGY.wxXCkey=1
xGY.wxXCkey=3
_(aBY,eDY)
var oTY=_n('view')
_rz(z,oTY,'class',102,c9X,o8X,gg)
var xUY=_v()
_(oTY,xUY)
if(_oz(z,103,c9X,o8X,gg)){xUY.wxVkey=1
var oVY=_n('view')
_rz(z,oVY,'class',104,c9X,o8X,gg)
var fWY=_v()
_(oVY,fWY)
if(_oz(z,105,c9X,o8X,gg)){fWY.wxVkey=1
var cXY=_mz(z,'basic-price',['color',106,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],c9X,o8X,gg)
_(fWY,cXY)
var hYY=_mz(z,'basic-price',['color',111,'integerFontSize',1,'price',2,'textDecoration',3],[],c9X,o8X,gg)
_(fWY,hYY)
}
else{fWY.wxVkey=2
var oZY=_mz(z,'basic-price',['color',115,'decimalFontSize',1,'fontWeight',2,'integerFontSize',3,'price',4],[],c9X,o8X,gg)
_(fWY,oZY)
}
fWY.wxXCkey=1
fWY.wxXCkey=3
fWY.wxXCkey=3
_(xUY,oVY)
}
else{xUY.wxVkey=2
}
xUY.wxXCkey=1
xUY.wxXCkey=3
_(aBY,oTY)
var tCY=_v()
_(aBY,tCY)
if(_oz(z,120,c9X,o8X,gg)){tCY.wxVkey=1
}
tCY.wxXCkey=1
_(o0X,aBY)
return o0X
}
c6X.wxXCkey=4
_2z(z,85,h7X,e,s,gg,c6X,'item','index','{{item.id}}')
var f5X=_v()
_(o4X,f5X)
if(_oz(z,121,e,s,gg)){f5X.wxVkey=1
}
f5X.wxXCkey=1
_(fQX,o4X)
var cRX=_v()
_(fQX,cRX)
if(_oz(z,122,e,s,gg)){cRX.wxVkey=1
var c1Y=_mz(z,'flash-stepper',['bind:onAddClick',123,'bind:onDecClick',1,'count',2,'data-id',3,'type',4],[],e,s,gg)
_(cRX,c1Y)
}
var o2Y=_n('view')
_rz(z,o2Y,'class',128,e,s,gg)
var l3Y=_v()
_(o2Y,l3Y)
if(_oz(z,129,e,s,gg)){l3Y.wxVkey=1
var t5Y=_v()
_(l3Y,t5Y)
if(_oz(z,130,e,s,gg)){t5Y.wxVkey=1
}
t5Y.wxXCkey=1
}
var a4Y=_v()
_(o2Y,a4Y)
if(_oz(z,131,e,s,gg)){a4Y.wxVkey=1
var e6Y=_v()
_(a4Y,e6Y)
if(_oz(z,132,e,s,gg)){e6Y.wxVkey=1
}
var b7Y=_v()
_(a4Y,b7Y)
if(_oz(z,133,e,s,gg)){b7Y.wxVkey=1
}
e6Y.wxXCkey=1
b7Y.wxXCkey=1
}
else if(_oz(z,134,e,s,gg)){a4Y.wxVkey=2
var o8Y=_n('view')
_rz(z,o8Y,'class',135,e,s,gg)
var o0Y=_n('view')
_rz(z,o0Y,'bind:tap',136,e,s,gg)
var fAZ=_v()
_(o0Y,fAZ)
if(_oz(z,137,e,s,gg)){fAZ.wxVkey=1
}
fAZ.wxXCkey=1
_(o8Y,o0Y)
var x9Y=_v()
_(o8Y,x9Y)
if(_oz(z,138,e,s,gg)){x9Y.wxVkey=1
}
x9Y.wxXCkey=1
_(a4Y,o8Y)
}
else{a4Y.wxVkey=3
var cBZ=_n('view')
_rz(z,cBZ,'bind:tap',140,e,s,gg)
var hCZ=_v()
_(cBZ,hCZ)
if(_oz(z,141,e,s,gg)){hCZ.wxVkey=1
}
hCZ.wxXCkey=1
_(a4Y,cBZ)
}
var oDZ=_n('view')
_rz(z,oDZ,'class',142,e,s,gg)
var lGZ=_n('view')
_rz(z,lGZ,'bind:tap',143,e,s,gg)
var aHZ=_v()
_(lGZ,aHZ)
if(_oz(z,144,e,s,gg)){aHZ.wxVkey=1
}
aHZ.wxXCkey=1
_(oDZ,lGZ)
var cEZ=_v()
_(oDZ,cEZ)
if(_oz(z,145,e,s,gg)){cEZ.wxVkey=1
}
var oFZ=_v()
_(oDZ,oFZ)
if(_oz(z,146,e,s,gg)){oFZ.wxVkey=1
var tIZ=_v()
_(oFZ,tIZ)
if(_oz(z,147,e,s,gg)){tIZ.wxVkey=1
}
tIZ.wxXCkey=1
}
else{oFZ.wxVkey=2
}
cEZ.wxXCkey=1
oFZ.wxXCkey=1
_(o2Y,oDZ)
l3Y.wxXCkey=1
a4Y.wxXCkey=1
_(fQX,o2Y)
var hSX=_v()
_(fQX,hSX)
if(_oz(z,148,e,s,gg)){hSX.wxVkey=1
}
var oTX=_v()
_(fQX,oTX)
if(_oz(z,149,e,s,gg)){oTX.wxVkey=1
var eJZ=_mz(z,'promotion-detail',['class',150,'promotion',1],[],e,s,gg)
_(oTX,eJZ)
}
var cUX=_v()
_(fQX,cUX)
if(_oz(z,152,e,s,gg)){cUX.wxVkey=1
var bKZ=_n('view')
_rz(z,bKZ,'class',153,e,s,gg)
var oNZ=_v()
_(bKZ,oNZ)
var fOZ=function(hQZ,cPZ,oRZ,gg){
var oTZ=_v()
_(oRZ,oTZ)
if(_oz(z,156,hQZ,cPZ,gg)){oTZ.wxVkey=1
var lUZ=_v()
_(oTZ,lUZ)
if(_oz(z,157,hQZ,cPZ,gg)){lUZ.wxVkey=1
var aVZ=_n('view')
_rz(z,aVZ,'class',158,hQZ,cPZ,gg)
var tWZ=_v()
_(aVZ,tWZ)
if(_oz(z,160,hQZ,cPZ,gg)){tWZ.wxVkey=1
}
tWZ.wxXCkey=1
_(lUZ,aVZ)
}
else{lUZ.wxVkey=2
var eXZ=_n('discount-item')
_rz(z,eXZ,'discount',161,hQZ,cPZ,gg)
_(lUZ,eXZ)
}
lUZ.wxXCkey=1
lUZ.wxXCkey=3
}
oTZ.wxXCkey=1
oTZ.wxXCkey=3
return oRZ
}
oNZ.wxXCkey=4
_2z(z,154,fOZ,e,s,gg,oNZ,'item','index','{{index}}')
var oLZ=_v()
_(bKZ,oLZ)
if(_oz(z,162,e,s,gg)){oLZ.wxVkey=1
}
var xMZ=_v()
_(bKZ,xMZ)
if(_oz(z,163,e,s,gg)){xMZ.wxVkey=1
}
oLZ.wxXCkey=1
xMZ.wxXCkey=1
_(cUX,bKZ)
}
var oVX=_v()
_(fQX,oVX)
if(_oz(z,164,e,s,gg)){oVX.wxVkey=1
var bYZ=_mz(z,'view',['bindtap',165,'class',1],[],e,s,gg)
var oZZ=_v()
_(bYZ,oZZ)
if(_oz(z,167,e,s,gg)){oZZ.wxVkey=1
}
else if(_oz(z,168,e,s,gg)){oZZ.wxVkey=2
var x1Z=_v()
_(oZZ,x1Z)
if(_oz(z,169,e,s,gg)){x1Z.wxVkey=1
var o2Z=_v()
_(x1Z,o2Z)
var f3Z=_oz(z,170,e,s,gg)
var c4Z=_gd(x[0],f3Z,e_,d_)
if(c4Z){
var h5Z={}
var cur_globalf=gg.f
o2Z.wxXCkey=3
c4Z(h5Z,h5Z,o2Z,gg)
gg.f=cur_globalf
}
else _w(f3Z,x[0],1,20443)
}
else{x1Z.wxVkey=2
var o6Z=_v()
_(x1Z,o6Z)
var c7Z=_oz(z,172,e,s,gg)
var o8Z=_gd(x[0],c7Z,e_,d_)
if(o8Z){
var l9Z={}
var cur_globalf=gg.f
o6Z.wxXCkey=3
o8Z(l9Z,l9Z,o6Z,gg)
gg.f=cur_globalf
}
else _w(c7Z,x[0],1,20730)
}
x1Z.wxXCkey=1
}
oZZ.wxXCkey=1
_(oVX,bYZ)
}
var lWX=_v()
_(fQX,lWX)
if(_oz(z,173,e,s,gg)){lWX.wxVkey=1
var a0Z=_mz(z,'view',['bindtap',174,'class',1],[],e,s,gg)
var tA1=_v()
_(a0Z,tA1)
if(_oz(z,176,e,s,gg)){tA1.wxVkey=1
}
else if(_oz(z,177,e,s,gg)){tA1.wxVkey=2
var eB1=_v()
_(tA1,eB1)
var bC1=_oz(z,178,e,s,gg)
var oD1=_gd(x[0],bC1,e_,d_)
if(oD1){
var xE1={}
var cur_globalf=gg.f
eB1.wxXCkey=3
oD1(xE1,xE1,eB1,gg)
gg.f=cur_globalf
}
else _w(bC1,x[0],1,21721)
}
tA1.wxXCkey=1
_(lWX,a0Z)
}
var aXX=_v()
_(fQX,aXX)
if(_oz(z,179,e,s,gg)){aXX.wxVkey=1
var oF1=_mz(z,'view',['bindtap',180,'class',1],[],e,s,gg)
var fG1=_v()
_(oF1,fG1)
if(_oz(z,182,e,s,gg)){fG1.wxVkey=1
}
else if(_oz(z,183,e,s,gg)){fG1.wxVkey=2
var cH1=_v()
_(fG1,cH1)
if(_oz(z,184,e,s,gg)){cH1.wxVkey=1
var hI1=_v()
_(cH1,hI1)
var oJ1=_oz(z,185,e,s,gg)
var cK1=_gd(x[0],oJ1,e_,d_)
if(cK1){
var oL1={}
var cur_globalf=gg.f
hI1.wxXCkey=3
cK1(oL1,oL1,hI1,gg)
gg.f=cur_globalf
}
else _w(oJ1,x[0],1,22260)
}
else{cH1.wxVkey=2
var lM1=_v()
_(cH1,lM1)
var aN1=_oz(z,187,e,s,gg)
var tO1=_gd(x[0],aN1,e_,d_)
if(tO1){
var eP1={}
var cur_globalf=gg.f
lM1.wxXCkey=3
tO1(eP1,eP1,lM1,gg)
gg.f=cur_globalf
}
else _w(aN1,x[0],1,22583)
}
cH1.wxXCkey=1
}
fG1.wxXCkey=1
_(aXX,oF1)
}
var tYX=_v()
_(fQX,tYX)
if(_oz(z,188,e,s,gg)){tYX.wxVkey=1
}
cRX.wxXCkey=1
cRX.wxXCkey=3
hSX.wxXCkey=1
oTX.wxXCkey=1
oTX.wxXCkey=3
cUX.wxXCkey=1
cUX.wxXCkey=3
oVX.wxXCkey=1
lWX.wxXCkey=1
aXX.wxXCkey=1
tYX.wxXCkey=1
_(xOX,fQX)
oPX.wxXCkey=1
_(oNX,xOX)
_(oRV,oNX)
var cWV=_v()
_(oRV,cWV)
if(_oz(z,189,e,s,gg)){cWV.wxVkey=1
var bQ1=_v()
_(cWV,bQ1)
var oR1=_oz(z,191,e,s,gg)
var xS1=_gd(x[0],oR1,e_,d_)
if(xS1){
var oT1=_1z(z,190,e,s,gg) || {}
var cur_globalf=gg.f
bQ1.wxXCkey=3
xS1(oT1,oT1,bQ1,gg)
gg.f=cur_globalf
}
else _w(oR1,x[0],1,23142)
}
var fU1=_n('view')
_rz(z,fU1,'class',192,e,s,gg)
var hW1=_mz(z,'view',['bindtap',193,'class',1],[],e,s,gg)
var oX1=_v()
_(hW1,oX1)
if(_oz(z,195,e,s,gg)){oX1.wxVkey=1
}
oX1.wxXCkey=1
_(fU1,hW1)
var cY1=_mz(z,'view',['bindtap',196,'class',1],[],e,s,gg)
var oZ1=_v()
_(cY1,oZ1)
var l11=_oz(z,198,e,s,gg)
var a21=_gd(x[0],l11,e_,d_)
if(a21){
var t31={}
var cur_globalf=gg.f
oZ1.wxXCkey=3
a21(t31,t31,oZ1,gg)
gg.f=cur_globalf
}
else _w(l11,x[0],1,23928)
_(fU1,cY1)
var cV1=_v()
_(fU1,cV1)
if(_oz(z,199,e,s,gg)){cV1.wxVkey=1
var e41=_mz(z,'view',['bindtap',200,'class',1],[],e,s,gg)
var b51=_n('view')
_rz(z,b51,'class',202,e,s,gg)
var o61=_v()
_(b51,o61)
if(_oz(z,203,e,s,gg)){o61.wxVkey=1
}
var x71=_v()
_(b51,x71)
if(_oz(z,204,e,s,gg)){x71.wxVkey=1
}
o61.wxXCkey=1
x71.wxXCkey=1
_(e41,b51)
var o81=_v()
_(e41,o81)
var f91=_oz(z,205,e,s,gg)
var c01=_gd(x[0],f91,e_,d_)
if(c01){
var hA2={}
var cur_globalf=gg.f
o81.wxXCkey=3
c01(hA2,hA2,o81,gg)
gg.f=cur_globalf
}
else _w(f91,x[0],1,24650)
_(cV1,e41)
}
cV1.wxXCkey=1
_(oRV,fU1)
var oB2=_v()
_(oRV,oB2)
var cC2=function(lE2,oD2,aF2,gg){
var eH2=_n('text-html')
_rz(z,eH2,'text',207,lE2,oD2,gg)
_(aF2,eH2)
return aF2
}
oB2.wxXCkey=4
_2z(z,206,cC2,e,s,gg,oB2,'item','index','')
fSV.wxXCkey=1
cTV.wxXCkey=1
hUV.wxXCkey=1
hUV.wxXCkey=3
oVV.wxXCkey=1
oVV.wxXCkey=3
cWV.wxXCkey=1
_(aLV,oRV)
var bI2=_n('view')
_rz(z,bI2,'style',208,e,s,gg)
var oJ2=_mz(z,'select-phone-prefix',['bindonCloseModal',209,'bindonPrefixTap',1,'currPrefix',2,'needShowEntrance',3,'needShowModal',4,'openTelPrefix',5],[],e,s,gg)
_(bI2,oJ2)
var xK2=_mz(z,'select-phone-prefix',['bindonCloseModal',215,'bindonPrefixTap',1,'currPrefix',2,'needShowEntrance',3,'needShowModal',4,'openTelPrefix',5],[],e,s,gg)
_(bI2,xK2)
_(aLV,bI2)
var bOV=_v()
_(aLV,bOV)
if(_oz(z,221,e,s,gg)){bOV.wxVkey=1
}
var oL2=_v()
_(aLV,oL2)
if(_oz(z,223,e,s,gg)){oL2.wxVkey=1
}
else{oL2.wxVkey=2
var fM2=_n('view')
var cN2=_v()
_(fM2,cN2)
if(_oz(z,224,e,s,gg)){cN2.wxVkey=1
}
else{cN2.wxVkey=2
var hO2=_mz(z,'view',['bindtap',225,'class',1,'data-flag',2],[],e,s,gg)
var oP2=_v()
_(hO2,oP2)
if(_oz(z,228,e,s,gg)){oP2.wxVkey=1
}
oP2.wxXCkey=1
_(cN2,hO2)
}
cN2.wxXCkey=1
_(oL2,fM2)
}
oL2.wxXCkey=1
var cQ2=_mz(z,'mach-custom-container',['bind:cancel',229,'biz',1,'machData',2,'moduleId',3,'packageType',4,'templateId',5],[],e,s,gg)
_(aLV,cQ2)
var oR2=_mz(z,'drug-medicare',['bind:medicarePay',235,'bind:normalPay',1,'bind:recMedicare',2,'id',3,'medicareDataString',4,'medicarePoiId',5,'medicarePoiIdStr',6],[],e,s,gg)
_(aLV,oR2)
var oPV=_v()
_(aLV,oPV)
if(_oz(z,242,e,s,gg)){oPV.wxVkey=1
var lS2=_mz(z,'async-bottom-popup',['bind:close_popup',243,'packageType',1,'steps',2,'subTitle',3,'title',4],[],e,s,gg)
_(oPV,lS2)
}
var aT2=_v()
_(aLV,aT2)
var tU2=_oz(z,249,e,s,gg)
var eV2=_gd(x[0],tU2,e_,d_)
if(eV2){
var bW2=_1z(z,248,e,s,gg) || {}
var cur_globalf=gg.f
aT2.wxXCkey=3
eV2(bW2,bW2,aT2,gg)
gg.f=cur_globalf
}
else _w(tU2,x[0],1,27969)
var oX2=_v()
_(aLV,oX2)
var xY2=_oz(z,251,e,s,gg)
var oZ2=_gd(x[0],xY2,e_,d_)
if(oZ2){
var f12=_1z(z,250,e,s,gg) || {}
var cur_globalf=gg.f
oX2.wxXCkey=3
oZ2(f12,f12,oX2,gg)
gg.f=cur_globalf
}
else _w(xY2,x[0],1,28237)
var c22=_v()
_(aLV,c22)
var h32=_oz(z,253,e,s,gg)
var o42=_gd(x[0],h32,e_,d_)
if(o42){
var c52=_1z(z,252,e,s,gg) || {}
var cur_globalf=gg.f
c22.wxXCkey=3
o42(c52,c52,c22,gg)
gg.f=cur_globalf
}
else _w(h32,x[0],1,28546)
var o62=_v()
_(aLV,o62)
var l72=_oz(z,255,e,s,gg)
var a82=_gd(x[0],l72,e_,d_)
if(a82){
var t92=_1z(z,254,e,s,gg) || {}
var cur_globalf=gg.f
o62.wxXCkey=3
a82(t92,t92,o62,gg)
gg.f=cur_globalf
}
else _w(l72,x[0],1,28826)
var e02=_v()
_(aLV,e02)
var bA3=_oz(z,257,e,s,gg)
var oB3=_gd(x[0],bA3,e_,d_)
if(oB3){
var xC3=_1z(z,256,e,s,gg) || {}
var cur_globalf=gg.f
e02.wxXCkey=3
oB3(xC3,xC3,e02,gg)
gg.f=cur_globalf
}
else _w(bA3,x[0],1,29111)
var oD3=_v()
_(aLV,oD3)
var fE3=_oz(z,259,e,s,gg)
var cF3=_gd(x[0],fE3,e_,d_)
if(cF3){
var hG3=_1z(z,258,e,s,gg) || {}
var cur_globalf=gg.f
oD3.wxXCkey=3
cF3(hG3,hG3,oD3,gg)
gg.f=cur_globalf
}
else _w(fE3,x[0],1,29166)
var oH3=_v()
_(aLV,oH3)
var cI3=_oz(z,261,e,s,gg)
var oJ3=_gd(x[0],cI3,e_,d_)
if(oJ3){
var lK3=_1z(z,260,e,s,gg) || {}
var cur_globalf=gg.f
oH3.wxXCkey=3
oJ3(lK3,lK3,oH3,gg)
gg.f=cur_globalf
}
else _w(cI3,x[0],1,29223)
var xQV=_v()
_(aLV,xQV)
if(_oz(z,262,e,s,gg)){xQV.wxVkey=1
var aL3=_mz(z,'pack-fee-rule',['bind:onCloseFeeRule',263,'detail',1,'list',2,'type',3],[],e,s,gg)
_(xQV,aL3)
}
var tM3=_mz(z,'new-dialog',['bind:submitAction',267,'button_list',1,'show',2,'title',3],[],e,s,gg)
var eN3=_v()
_(tM3,eN3)
if(_oz(z,271,e,s,gg)){eN3.wxVkey=1
}
eN3.wxXCkey=1
_(aLV,tM3)
var bO3=_mz(z,'missing-foods-modal',['bind:closeForbidModal',272,'missingfoods',1,'show',2,'title',3],[],e,s,gg)
_(aLV,bO3)
bOV.wxXCkey=1
oPV.wxXCkey=1
oPV.wxXCkey=3
xQV.wxXCkey=1
xQV.wxXCkey=3
tMV.pop()
tMV.pop()
tMV.pop()
tMV.pop()
tMV.pop()
tMV.pop()
tMV.pop()
tMV.pop()
eNV.pop()
_(r,aLV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/preview.wxml'] = [$gwx1_XC_45, './package/preview/preview.wxml'];else __wxAppCode__['package/preview/preview.wxml'] = $gwx1_XC_45( './package/preview/preview.wxml' );
	;__wxRoute = "package/preview/preview";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/preview.js";define("package/preview/preview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/createForOfIteratorHelper");require("../../@babel/runtime/helpers/Arrayincludes");var i=require("../../@babel/runtime/helpers/typeof"),a=require("../../@babel/runtime/helpers/defineProperty"),r=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../@babel/runtime/helpers/slicedToArray"),c=require("../../adapter/index.js"),d=require("../../utils/business/newOwlErrorManager.js"),p=require("../../utils/pay-madicare.js"),u=require("../../constants.js"),l=require("../../actions/addr-edit.js"),_=require("../../actions/purchase.js"),f=e(require("../../utils/business/errorInfoReport.js")),h=e(require("../../components/cart/cart-manager/index.js")),g=e(require("./coupon-cash.js")),m=require("../../utils/business/subscribeMessage.js"),v=e(require("../order-info/drug-strict.js")),b=require("../../config/package-constants.js"),y=require("../../utils/param.js"),w=e(require("../../utils/get-poi-id.js")),k=e(require("../../utils/wx-adapter-web.js")),S=require("../../utils/business/follow-order.js"),x=e(require("../../sdk/buz-api/drug-new-pay-cashier.js")),D=require("../../utils/business/sg-link-data.js"),C=e(require("../../utils/drug-cid-util.js")),P=e(require("../../sdk/app.drug.js")),A=require("../../utils/ipx.js"),I=require("../../constants.js"),T=I.ACTION_CLICK,M=I.P_SUBMIT_ORDER,E=I.P_ORDERDETAIL,O=I.B_ORDERSTATUS,R=I.B_SUBMIT,B=I.URL_PREFIX,F=I.isBaiduSmartApp,L=I.CROSS_BORDER_STATUS,U=I.CROSS_BORDER_ON_MSG,N=require("../../utils/business/mtpay.js"),q=N.mtpay,j=N.isMtpay,G=require("../../utils/split-float.js"),V=require("../../utils/mix.js"),J=require("./picker/arrival-time/index.js"),H=require("../../api/index.js"),z=H.orderSubmit,W=H.orderUpdate,X=H.pay,K=H.getValidCoupons,Q=H.couponDisableReason,Z=H.getCouponsList,Y=H.getShippingCoupons,$=H.prescriptionInfo,ee=H.getaddrV2,te=require("../../api/analytics.js"),ie=te.event,ae=te.manual_pv,re=require("./log.js"),oe=c.wxAPI.redirectTo,ne=c.wxAPI.navigateTo,se=c.wxAPI.switchTab,ce=require("../../api/wx.js").requestPayment,de=require("../../utils/med-ab-util.js").medAbPay,pe=require("../../pages/base.js"),ue=require("../../weapp-redux/index.js").connect,le=require("../../utils/object-assign.js"),_e=require("../../utils/image-scale.js"),fe=require("../../utils/format-price.js"),he=require("../../utils/fix-price.js"),ge=require("../../sdk/drug-context-need2deprecated.js"),me=require("../utils/searchHighLight.js"),ve=require("../utils/process-highlight-tags.js").processHighlightTags,be=function(){return u.isZfbWmMp||!1},ye=function(e){return e.forEach((function(e){var t=e.amount,i=G(t),a=s(i,2);e.amount=a[0],e.tail=a[1]})),e},we=1,ke={is_prescription:"",purchase_type:""},Se=1,xe={pageName:"preview",pageTokenMetric:"WXPreview",business_type:0,isGoOtherPayFlag:!1,order_call_back_info:null,data:{isInWaimaiAlipayMp:!1,isSupportSelfpick:!1,isSelfpick:!1,distance:null,selfpickShopAddress:"",selfpickTel:"",isAgreeSelfpick:null,selfpickTime:"",selfpickClickable:!0,isEditingTel:!1,wx_type:"main",isFocusFlowerBlcok:!1,isShowFlowerBlock:!1,flowerPhone:null,mtpayFlag:!1,inited:!1,index:0,isUnifyPriceExp:!1,foodlistCopy:[],foodToggleWord:"展开更多",moreFoodImgClass:"",submiting:!1,isTipLengthOverTwo:!1,scrollTop:0,pay_info:[],payType:2,previewErrorMsg:"",previewData:{},address_info:{},formValidState:"",addressSelectShow:!1,addresses:[],tip:"",poi_coupon_info:null,coupon_info:null,shipping_coupon_info:null,poiCouponlist:{},couponlist:{},couponDisableReasons:{},shippingCouponlist:{},shippingCouponModalShown:!1,expiredCoupons:null,expiredCouponCount:0,diners_option_value:"",diners_count:0,dinnerOption:{show:!1,tableware_advocate_tip:""},hasUndoneAddr:!1,canNotShippingAddr:!1,privacy:{support:!1,title:"号码保护",icon:"",openTitle:"对商家、骑手隐藏您的真实手机号，保护您的隐私",offTitle:"对商家、骑手隐藏您的真实手机号，保护您的隐私",using:0,showIntro:!1},isIpx:A(),mach_patient_info:[],rpDrugData:null,isShowFeeRule:!1,crossBorderData:null,crossBorderNativeData:null,medicarePoiId:"",medicarePoiIdStr:"",canVokeMedicarePay:!1,medicareDataString:"",showGiftsDialog:!1,giftsDialogData:{},showForbidSaleModal:!1,demo:!1,previewBlockLx:{},isAddressEmpty:!0,middlePage:"",canAdd:!1,showDrugColdPopup:!1,drugPoiCouponMatrixA:!1},flowerBookingPhone:"",flowerCaution:"",confirm_submit:0,isFruitGroup:!1,group_buy_info:{},group_buy_info_time:{},address_modify:0,isDrugNewAddAddressInMt:!1,onFlowerMessageChange:function(e){var t=e.detail,i=t.phone,a=t.message;void 0!==i&&(this.lxFlowerPhoneClick(),this.flowerBookingPhone=i),void 0!==a&&(this.lxFlowerMessageClick(),this.flowerCaution=a)},getDrugNewAddressExpInMt:function(){var e=this;return n(o().mark((function t(){var i,a,r;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,P.default.getDrugApp();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:i=t.t0,a=i.getABSync("drug_preview_new_add_address_mt")||{},r=a.exp_name&&a.exp_name.includes("A"),e.isDrugNewAddAddressInMt=r,t.next=16;break;case 12:t.prev=12,t.t1=t.catch(0),f.default.catReportDrug("drug_preview_new_add_address_mt",JSON.stringify(t.t1),"error"),e.isDrugNewAddAddressInMt=!1;case 16:case"end":return t.stop()}}),t,null,[[0,12]])})))()},getAddAddressUrl:function(){var e="/package/addr-add/addr-add";return this.isDrugNewAddAddressInMt&&(e="/waimai-mt/packages/loc-new/index/index"),e},getSelectedAddr:function(){var e=this.data.previewData,t=e.address_type,i=e.address_info,a=i.phone,o=i.phone_inter_code,n=a;a&&a.indexOf("_")>-1&&(n=a.split("_")[1]);var s=r(r({},i),{},{phone:o&&86!==Number(o)?"".concat(o,"_").concat(n):n});return 1===t?s:null},addressInclude:!1,refreshAddresses:function(){var e=this;return n(o().mark((function t(){var i,a,r,n,s,c,d,p,u,l,_;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,a=i.poi_id,r=i.poi_id_str,e.addressInclude=!1,n=(0,b.getTypeConst)("main"),s=n.client_id,c={type:2,wm_poi_id:a,poi_id_str:r,scene:1,client_id:s},e.appendGroupInfoArgs(c),e.data.canAdd&&e.appendSGJHDArgs(c),t.next=8,ee(c);case 8:(d=t.sent).forEach((function(t){var i=e.parsePhone(t.phone),a=i.phone,r=i.prefix;t.phone=a,t.phone_inter_code=r})),p=!!d.filter((function(e){return e.bind_type<11})).length,u=!!d.filter((function(e){return 1!==e.can_shipping})).length,e.setData({addresses:d,hasUndoneAddr:p,canNotShippingAddr:u}),l=e.data.previewData.address_info,d.forEach((function(t){e.data.previewData.address_info&&t.id===e.data.previewData.address_info.id&&t.can_shipping&&(le(l,t),e.addressInclude=!0)})),_={},Object.keys({address_info:l}).forEach((function(t){_["previewData.".concat(t)]=e.addressInclude?l:{}})),e.setData(_);case 18:case"end":return t.stop()}}),t)})))()},onTapSwitchPrivacyService:function(){var e=this.data.privacy;this.setData({privacy:r(r({},e),{},{using:1===e.using?0:1})}),this.refresh()},onTapPrivacyServiceHelp:function(){this.privacyExplainUrl&&ne({url:"/pages/web-view/web-view?type=DIRECT&redirectUrl=".concat(encodeURIComponent(this.privacyExplainUrl)),notNeedAdapter:!1})},onTapClosePrivacyServiceHelp:function(){this.setData({privacy:r(r({},this.data.privacy),{},{showIntro:!1})})},onOpenSelfpickTelPrefix:function(){this.setData({openSelfpickTelPrefix:!0})},onOpenFollowerTelPrefix:function(){this.setData({openFollowerTelPrefix:!0})},onClickSelectAddr:function(){var e=this;return n(o().mark((function t(){var i,a,r,n,s,c,d,p;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return C.default.setCloseLoc(!1),e.loading(!0),t.prev=2,t.next=5,e.refreshAddresses();case 5:for(i=e.data,a=i.addresses,r=i.poi_id,n=i.poi_id_str,s=0,c=a.length-1;c>-1;--c)1===a[c].can_shipping&&(s+=1);if(0!==s){t.next=14;break}return d=e.getAddAddressUrl(),t.next=12,ne({url:"".concat(d,"?from=preview&poi_id=").concat(r,"&poi_id_str=").concat(n||"","&source_BU=").concat(e.source_BU),notNeedAdapter:e.isDrugNewAddAddressInMt,fail:function(){}});case 12:t.next=15;break;case 14:e.setData({addressSelectShow:!0});case 15:t.next=21;break;case 17:t.prev=17,t.t0=t.catch(2),p=t.t0.message,e.toast({message:p});case 21:e.loading(!1);case 22:case"end":return t.stop()}}),t,null,[[2,17]])})))()},onClickAddressMask:function(){this.setData({addressSelectShow:!1,addresses:[]})},goAddrAdd:function(){var e=this.data,t=e.poi_id,i=e.poi_id_str,a=this.getAddAddressUrl();ne({url:"".concat(a,"?from=preview&poi_id=").concat(t,"&poi_id_str=").concat(i,"&source_BU=").concat(this.source_BU),notNeedAdapter:this.isDrugNewAddAddressInMt})},onClickAddress:function(e){for(var t=e.currentTarget.dataset.id,i=this.data.addresses,a=null,r=i.length-1;r>-1;--r){var o=i[r];if(String(o.id)===String(t)){a=o;break}}a&&(a.phone=86!==a.phone_inter_code&&a.phone_inter_code?"".concat(a.phone_inter_code,"_").concat(a.phone):a.phone,this.setRecipient(a),this.setData({addressSelectShow:!1,addresses:[],formValidState:""}),(this.data.previewData.address_info||{}).id!==t&&(this.address_modify=1),this.refresh({selectedAddr:a}))},onClickAddressEdit:function(e){var t=this;return n(o().mark((function i(){var a,r,n,s,c,d,p,u,l;return o().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:a=e.currentTarget.dataset.id,r=t.data,n=r.poi_id,s=r.poi_id_str,c=r.addresses,d=null,p=c.length-1;case 4:if(!(p>-1)){i.next=12;break}if(u=c[p],String(u.id)!==String(a)){i.next=9;break}return d=u,i.abrupt("break",12);case 9:--p,i.next=4;break;case 12:if(!d){i.next=17;break}return t.dispatchAddrEdit(d),l=t.getAddAddressUrl(),i.next=17,ne({url:"".concat(l,"?from=preview&action=edit&addr_id=").concat(a,"&poi_id=").concat(n,"&poi_id_str=").concat(s||"","&source_BU=").concat(t.source_BU),notNeedAdapter:t.isDrugNewAddAddressInMt});case 17:case"end":return i.stop()}}),i)})))()},replaceOrderChannel:function(){try{var e=(0,c.getUtmSource)();return"16031"!==e&&"16032"!==e||"drug"!==this.source_BU||f.default.catReportDrug("split-preview-utm",JSON.stringify({utmCode:e}),"warn"),"16031"===e||"16032"===e?"sgsjxcx":""}catch(e){return""}},onClickShowMoreRules:function(e){var t=e.currentTarget.dataset,i=t.index,r=t.type,o=this.data,n=o.expiredCoupons,s=o.couponlist,c=[],d="";"canuse"===r&&(c=s.valid,d="couponlist.valid[".concat(i,"].showMoreRules")),"cantuse"===r&&(c=s.invalid,d="couponlist.invalid[".concat(i,"].showMoreRules")),"expire"===r&&(c=n,d="expiredCoupons[".concat(i,"].showMoreRules")),this.setData(a({},d,!c[i].showMoreRules))},getPatientId:function(){return(0,c.getStore)().getState().purchase.patient||null||null},orderSubmitArgs:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=(0,c.getStore)().getState(),a=i.purchase,o=void 0===a?{}:a,n=this.getPatientId(),s=o.inquiry_id||this.prescription_info.inquiry_id,d=this.prescription_info.rp_list?{rp_list:this.prescription_info.rp_list}:{},p=this.submitTouchPoint,u=this.data,l=u.coupon_info,_=u.poi_coupon_info,f=u.shipping_coupon_info,h=u.poiHasSelected,g=u.currShowCouponViewId,m=u.drugActiveProductCouponViewId,v=u.drugPoiCouponMatrixA,b=u.previewData,y=b.foodlist,w=b.original_price,k=b.ahead_discount_time,S=b.callback_info.preview_order_callback_info,x=b.is_express_delivery,D=u.privacy.using,C=u.crossBorderData,P=this.data,A=P.previewData,I=P.isShowFlowerBlock,T=P.flowerPhonePrefix,M=A.expected_arrival_info||{},E=M.unixtime||0,O=v?m:g,R=h.productCoupon?O:null,B=t.payType,F=void 0===B?this.data.payType:B,L=t.coupon_view_id,U=void 0===L?l&&l.selected_coupon_view_id||"-1":L,N=t.poicoupon_view_id,q=void 0===N?_&&_.selected_coupon_view_id||"0":N,j=t.shipping_coupon_view_id,G=void 0===j?f&&f.selected_shipping_coupon_view_id||"0":j,V=t.sg_item_coupon_view_id,J=void 0===V?this.multi_pn_829?R:void 0:V,H=t.submit_once_again,z=void 0===H?0:H,W=t.hash_id,X=void 0===W?"":W,K=t.business_type,Q=t.newCount,Z=t.selectedAddr,Y=void 0===Z?this.getSelectedAddr():Z,$=t.expected_arrival_time,ee=void 0===$?E:$;if(void 0!==K){var te=this.getCacheAddressInfo(K)||{};Y=1===K?{}:te.address_info,ee=1===K?0:te.unixtime}var ie=this.getSelfpickArgs(),ae=ie.self_delivery_agree_selected;console.log("================FGFGFG",this.selectProductCoupon,Object.keys(this.selectProductCoupon)&&Object.keys(this.selectProductCoupon).length?this.getSelectedProductCoupon(this.selectProductCoupon):(_||{}).selected_coupons);var re=Object.keys(this.selectProductCoupon)&&Object.keys(this.selectProductCoupon).length?this.getSelectedProductCoupon(this.selectProductCoupon):(_||{}).selected_coupons,oe={data:{act_page_code:this.act_page_code||c.globalData.act_page_code,wm_order_pay_type:F,expected_arrival_time:ee,foodlist:(y||[]).map((function(t){var i=t.sfc,a=t.spu_id,o=t.id,n=t.count,s=t.cart_id,c=t.attrs,d=t.activity_tag,p=t.supply_spu_id,u=t.supply_id,l=t.supply_poi_id_str,_=t.market_place_id,f={spu_id:a,id:o,count:n,cart_id:s,sfc:i,spu_attrs:c||[],attrs:(c||[]).map((function(e){return e.id})),activity_tag:d};return e.data.canAdd&&(f=r(r({},f),{},{supply_spu_id:p,supply_id:u,supply_poi_id_str:l,market_place_id:_,count:Q||n})),f})),poicoupon_view_id:q,coupon_view_id:U,shipping_coupon_view_id:G,sg_item_coupon_view_id:J,original_price:w,ahead_discount_time:k,confirm_submit:0,diners_count:this.data.diners_count?this.data.diners_count:0,submit_once_again:z,hash_id:X,privacy_selected:D,business_type:void 0!==K?K:this.business_type,self_delivery_agree_selected:ae,model_input_map:{special_patient_order:{patient_id:n},medical_insurance_order:{medicare_insurance_info:{check_status:this.isMedicarePay?2:0,subChannel:this.isMedicarePay&&this.medicalInsuranceChannel?this.medicalInsuranceChannel:void 0}},rx_order:this.callbackInfo?Object.assign(this.callbackInfo,{isSelected:this.isRxSelect}):this.callbackInfo},prescription_info:r({inquiry_id:s},d),preview_order_callback_info:S,kuaidi_delivery_alert:we&&(x?1:0),callback_info:this.order_call_back_info,selected_coupons:this.multi_pn_829?void 0:re,unpl:this.unpl||""},wm_order_channel:c.Storage.getStorageSync("wx_cold_boot_scene")||"",touchPoint:p};if(this.data.canAdd&&Q&&le(oe.data,{update_type:1}),I){var ne=this.data.flowerPhone;this.flowerCaution?le(oe.data,{booking_phone:(T&&86!==Number(T)?"".concat(T,"_").concat(this.flowerBookingPhone):this.flowerBookingPhone)||ne,caution:"[贺卡内容]".concat(this.flowerCaution," ").concat(this.data.cautionValue?"[其他备注]".concat(this.data.cautionValue):"").trim()}):le(oe.data,{booking_phone:(T&&86!==Number(T)?"".concat(T,"_").concat(this.flowerBookingPhone):this.flowerBookingPhone)||ne})}return Y&&le(oe.data,{addr_id:Y.id||0,addr_longitude:Y.longitude||0,addr_latitude:Y.latitude||0,recipient_name:Y.name||"",recipient_gender:Y.gender||"",recipient_address:Y.address||"",recipient_phone:Y.phone||"",house_number:Y.house_number||""}),this.appendGroupInfoArgs(oe.data,!0),C&&(oe=this.crossBorderAddParams(oe,C)),oe},crossBorderAddParams:function(e,t){var i=t.status,a=this.data.crossBorderNativeData,r=i===L.MANUAL_UN_FILLED||i===L.MANUAL_FILLED||i===L.REAL_NAME_AUTHORIZED_UN_ID_CARD||i===L.REAL_NAME_AUTHORIZED_UN_ID_CARD,o=i===L.UN_NAMED||i===L.REAL_NAME_UN_AUTHORIZED,n=i===L.REAL_NAME_AUTHORIZED,s=this.getMeaaageData(),c=null,d=null;return r&&s&&s.value&&(c=s.value),n&&a&&(c=a),o&&s&&s.value&&(d=s.value.jf_auth_success||!1),le(e.data.model_input_map,{cross_board_order:{jf_auth_success:d,cross_boader_data:c}}),e},getMeaaageData:function(){U.BUSINESS;var e=U.KEY;return c.Storage.getStorageSync(e)||{}},removeMeaaageData:function(){U.BUSINESS;var e=U.KEY;c.Storage.getStorageSync(e)&&wx.removeStorageSync(e)},stockFromMissingFoods:function(e){for(var t=function(e){if(!e)return[];var t=e.missingfoods;return t||(e.length?e:[])}(e),i=this.data.previewData.foodlist,a=Object.create(null),r=i.length-1;r>-1;--r){var o=i[r],n=o.id,s=o.count;a[n]=s}var d=t.map((function(e){var t=e.id,i=e.stock;return{id:t,count:Math.max(0,Math.min(a[t],i))}}));return c.globalData.missingProdcutList=t,d},dealSubmitError:function(e){var t,i,a=this,r=e.code,s=e.message,d=e.data,p=void 0===d?{}:d,u=arguments.length>1&&void 0!==arguments[1]&&arguments[1],l=getApp();if(5===r)p.order_token&&this.setToken({token:p.order_token}),this.alert({message:s,textOK:"知道了",ok:function(){wx.navigateBack()}});else if(8===r)this.confirm({message:s,textOK:"继续添加",textCancel:"不用了",ok:function(){!a.data.canAdd&&wx.navigateBack()}});else if(10===r||401===r)(0,c.Login)({});else if(3===r)this.alert({message:s,textOK:"知道了",ok:function(){a.stockFromMissingFoods(p),l.showCart=!0,wx.navigateBack()}});else if(17===r)this.alert({message:s,textOK:"知道了",ok:function(){a.stockFromMissingFoods(p),l.showCart=!0,!a.data.canAdd&&wx.navigateBack()}});else if(12===r)this.confirm({message:s,textCancel:"重新选择",textOK:"继续下单",cancel:function(){l.showCart=!0,wx.navigateBack()},ok:(i=n(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.refresh();case 2:return e.next=4,a.onClickSubmit();case 4:case"end":return e.stop()}}),e)}))),function(){return i.apply(this,arguments)})});else if(18===r)this.confirm({message:s,textCancel:"重新选择",textOK:"继续下单",cancel:function(){a.stockFromMissingFoods(p),l.showCart=!0,wx.navigateBack()},ok:(t=n(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.stockFromMissingFoods(p),e.next=3,a.refresh();case 3:return e.next=5,a.onClickSubmit();case 5:case"end":return e.stop()}}),e)}))),function(){return t.apply(this,arguments)})});else if(44===r){var _=p.button_list,h=p.content,g=p.title,m=void 0===g?"":g;if(_&&_.length>1){var v=_[0],b=_[1];if(v&&1===v.action&&b&&9===b.action)return void this.confirm({message:h,textOK:b.text||"继续付款",textCancel:v.text||"返回再逛逛",title:m,ok:function(){a.confirm_submit=1,a.onClickSubmit()},cancel:function(){a.refresh()}})}if(_&&_[1])switch(_[1].action){case 3:this.lxExpressView(),this.confirm({message:h,textOK:_[1].text||"继续提交订单",textCancel:_[0].text||"再想想",title:"快递发货说明",ok:function(){we=0,a.onClickSubmit(),a.lxExpressClick(0)},cancel:function(){a.lxExpressClick(1)}});break;case 4:this.confirm({message:s,textOK:_[1].text||"到店自取",textCancel:_[0].text||"取消",ok:function(){a.onClickUserInfoHeader({target:{dataset:{action:"selfpick"}}})}})}else _&&_[0]&&this.alert({message:h,textOK:_[0].text||"知道了"})}else if(46===r)this.alert({message:s,textOK:"知道了",ok:function(){a.setData({scrollTop:0})}});else if(64===r){var y=p.title,w=p.item_list,k=p.button_list;this.setData({showGiftsDialog:!0,giftsDialogData:{title:y,item_list:w,button_list:k}}),this.lxGiftlessView()}else if(66===r)this.handleForbidSaleErr(p);else if(70===r){var S=p.button_list,x=void 0===S?[]:S,D=p.content,C=void 0===D?"":D,P=p.title,A=void 0===P?"":P,I=x[0]||{},T=x[1]||{};this.confirm({title:A,message:C,textCancel:T.text||"",textOK:I.text||"",ok:function(){!this.data.canAdd&&wx.navigateBack()},cancel:function(){}})}else this.alert({message:s,ok:function(){p&&1===p.refresh&&a.refresh(),a.data.mtpayFlag&&(a.clearMealInfo(),wx.navigateBack())}}),u&&(r?f.default.raptorSetMetric("order-submit-fail",1,{code:r,message:s,data:p}):f.default.catReport("order-submit-fail",JSON.stringify({code:r,message:s,data:p})))},submitTouchPoint:"",handleSubmitState:function(e){this.setData({submiting:e})},handleForbidSaleErr:function(e){e&&Array.isArray(e.missingfoods)&&this.setData({showForbidSaleModal:!0,missingfoods:e.missingfoods})},closeForbidSaleModal:function(){this.setData({showForbidSaleModal:!1}),wx.navigateBack(),c.eventBus.fire("afterCloseForbidSaleModal",this.data.missingfoods)},startSubmit:function(){this.handleSubmitState(!0)},endSubmit:function(){this.handleSubmitState(!1),f.default.raptorSetMetric("MEDSubmitSuccess",1,{})},setHashId:function(e){this.hash_id=e},clearMealInfo:function(){var e=this.data,t=e.poi_id,i=e.poi_id_str;h.default.getCartById(i||t)&&h.default.getCartById(i||t).clear(),ge.clearCartByPoi(t,i,this.operateType),this.clearHashId()},clearHashId:function(){this.hash_id=void 0},isPhoneNumber:function(e,t){var i=null,a=e?Number(e):0,r=0;switch(Number(a)){case 86:i=/\d{11}/,r=11;break;case 852:case 853:i=/\d{8}/,r=8;break;case 886:i=/\d{9}/,r=9;break;default:i=/\d{11}/,r=11}return i.test(t)&&String(t).length===r},refreshPay:function(){var e=this.data;e.crossBorderData,e.bizLine,e.poi_id,e.poi_id_str;this.refresh({hash_id:this.hash_id,submit_once_again:1})},navigateToOtherPay:function(e){this.loading(!1),this.clearLazyLoading(),this.endSubmit();var t=(0,c.getStore)().getState().user,i=t.open_id,a=t.user_id;this.isGoOtherPayFlag=!1,ne({url:"/pages/other-pay/other-pay?order_view_id=".concat(e.hash_id,"&sponsor_open_id=").concat(i,"&sponsor_user_id=").concat(a,"&poi_id=").concat(this.data.poi_id,"&poi_id_str=").concat(this.data.poi_id_str||"","&anotherpay_source=frompreview&source_BU=").concat(this.source_BU)})},onClickSubmit:function(e){var t=this;return n(o().mark((function i(){var a,s,d,l,_,g,v,b,y,k,S,C,P,A,I,L,U,N,G,V,J,H,W,K,Q,Z,Y,$,ee,te,ae,re,ne,pe,ue,_e,fe,he,me,ve,ye,ke,Se,xe,De;return o().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!t.data.submiting){i.next=2;break}return i.abrupt("return");case 2:f.default.raptorSetMetric("MEDSubmitStart",1,{});try{e&&("otherPay"===(a=e.target.dataset.flag)?(t.isGoOtherPayFlag=!0,t.lxSupportPayByFriendClick()):"selfPay"===a&&(t.isGoOtherPayFlag=!1))}catch(e){console.error(e)}if(t.startSubmit(),ie({event_type:"click",val_bid:"b_ze9zqbcd",val_lab:{}}),s=t.data,d=s.poi_id,l=s.poi_id_str,e&&(_=e.detail,g=_.x,v=_.y,t.submitTouchPoint="".concat(g,",").concat(v)),b=t.data,y=b.previewData.expected_arrival_info.unixtime,k=b.isShowFlowerBlock,S=b.selfpickTelPrefix,C=t.getSelectedAddr()){i.next=14;break}return t.setData({formValidState:"no-address"}),t.endSubmit(),i.abrupt("return");case 14:if(P=t.getSelfpickArgs(),A=P.business_type,I=P.self_delivery_agree_selected,1!==A){i.next=23;break}if(I){i.next=19;break}return t.alert({message:"您没有同意并接受到店自取协议，请先同意后再提交订单",ok:function(){t.endSubmit()}}),i.abrupt("return");case 19:if(t.isPhoneNumber(S,t.data.selfpickTel)){i.next=23;break}return t.toast({message:"请输入正确的手机号"}),t.endSubmit(),i.abrupt("return");case 23:if(2!==parseInt(t.recommend_type,10)){i.next=26;break}return t.confirm({message:"是否确定配送到 ".concat(C.address," ").concat(C.house_number),textCancel:"取消",textOK:"确定",cancel:function(){t.endSubmit()},ok:function(){var e=n(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.endSubmit(),t.recommend_type=1,e.next=4,t.onClickSubmit();case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}()}),i.abrupt("return");case 26:if(-1!==y){i.next=30;break}return t.setData({formValidState:"no-time"}),t.endSubmit(),i.abrupt("return");case 30:if(L=t.data.flowerPhonePrefix,!k||t.isPhoneNumber(L,t.flowerBookingPhone)){i.next=35;break}return t.flowerBookingPhone?t.setData({formValidState:"error-flower-phone",isFocusFlowerBlcok:!0}):t.setData({formValidState:"no-flower-phone",isFocusFlowerBlcok:!0}),t.endSubmit(),i.abrupt("return");case 35:if(t.setData({formValidState:""}),t.loading(!0),t.traceTagStart({src_page:M,src_block:R,tgt_page:E,extra:{poi_id:d,poi_id_str:l},action:T}),U=null,i.prev=39,N=t.orderSubmitArgs(),(G=t.replaceOrderChannel())&&(N.wm_order_channel=G),le(N.data,{check_shipping_area:1,info:{code:"20000012"}}),N.trace_tag=t.traceTagEnd({tgt_block:O}),V=(0,c.getStore)().getState(),J=V.user.open_id,!t.isGoOtherPayFlag){i.next=56;break}return i.next=49,(0,c.getWxUserInfo)();case 49:if(i.t0=i.sent,i.t0){i.next=52;break}i.t0={};case 52:H=i.t0,le(N.data,{pay_by_friend:!0,wx_pay_params:{openid:J,app_id:(0,c.getAppId)(),avatar_url:H.avatarUrl||"",nickname:H.nickName||""}}),i.next=57;break;case 56:le(N.data,{pay_by_friend:!1,wx_pay_params:{openid:J,app_id:(0,c.getAppId)()}});case 57:return t.confirm_submit&&(le(N.data,{confirm_submit:t.confirm_submit}),t.confirm_submit=0),N.data.wm_poi_id&&N.data.poi_id_str||(N.data.wm_poi_id=t.data.poi_id,N.data.poi_id_str=t.data.poi_id_str,le(N.data,{ext_param:{cashierCType:"yiyao-h5"}})),t.startLazyLoading(),f.default.raptorSetMetric("MEDSubmitAPIStart",1,{}),i.next=63,c.Jsguard.getFinger();case 63:return W=i.sent,K=r(r({},N),{},{fingerprint:W}),"drug"===t.source_BU&&Object.assign(K.data,{unpl:t.unpl||""}),be()&&(Object.assign(K.data,u.AlipayParams),K=r(r({},K),u.AlipayParams)),i.next=69,z(K);case 69:U=i.sent,t.medicalInsuranceChannel&&(t.medicalInsuranceChannel=null),t.removeCpsUnpl(),f.default.raptorSetMetric("MEDSubmitAPISuccess",1,{}),we=1,i.next=89;break;case 76:if(i.prev=76,i.t1=i.catch(39),f.default.raptorSetMetric("MEDSubmitAPIFail",1,{exp_msg:i.t1.data||i.t1.message||i.t1.msg,exp_code:i.t1.code}),t.medicalInsuranceChannel&&(t.medicalInsuranceChannel=null),!(i.t1&&i.t1.code&&i.t1.data&&11==+i.t1.code&&1==+i.t1.data.refresh)){i.next=83;break}return i.next=83,t.refresh();case 83:return t.loading(!1),t.dealSubmitError(i.t1,!0),t.clearLazyLoading(),t.endSubmit(),i.t1&&i.t1.code?f.default.raptorSetMetric("SGWXSubmitAPIRequestFail",1,{code:i.t1.code,message:i.t1.message}):f.default.reportErrorInfo("SGWXSubmitAPIReqJsError",i.t1),i.abrupt("return");case 89:return Z=(Q=U).wm_order_pay_type,Y=Q.hash_id,$=Q.orderId,ee=Q.next_action,te=void 0===ee?0:ee,ae=Q.next_action_scheme,re=void 0===ae?"":ae,ne=Q.split_order_type,t.setHashId(Y),pe=null,i.prev=92,i.next=95,(0,m.getTemplateId)(Y);case 95:pe=i.sent,i.next=101;break;case 98:i.prev=98,i.t2=i.catch(92),console.error(i.t2);case 101:if(!t.isGoOtherPayFlag){i.next=109;break}return t.isFromOtherPay=!0,t.navigateToOtherPay(U),h.default.getCartById(l||d)&&h.default.getCartById(l||d).clear(),ge.clearCartByPoi(d,l,t.operateType),f.default.raptorSetMetric("MEDSubmitSuccess",1,{}),ie({nm:"order",event_type:"order",val_bid:"b_waimai_bp81y199_bo_2014070700000001",val_lab:{order_id:Y}}),i.abrupt("return");case 109:if(ie({event_type:"order",uid:(0,c.getStore)().getState().user?(0,c.getStore)().getState().user.user_id:"",val_bid:"b_wpvzssti",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,user_id:(0,c.getStore)().getState().user?(0,c.getStore)().getState().user.user_id:""}}),!(7===te&&re.length||3===te)){i.next=118;break}return ue=re||t.getPrescriptionDrugScheme(),_e="/package/order-info/order-info?pageType=".concat(t.pageType,"&order_id=").concat($,"&poi_id_str=").concat(l||"","&view_id=").concat(Y,"&share_coupon_pop=true&from=preview&source_BU=").concat(t.source_BU,"&auto_scheme=").concat(encodeURIComponent(ue)),oe({url:_e,isPreLoad:!0}),h.default.getCartById(l||d)&&h.default.getCartById(l||d).clear(),ge.clearCartByPoi(d,l,t.operateType),t._clearLoading(),i.abrupt("return");case 118:if(fe="drug"===t.source_BU&&!1,2!==Z){i.next=179;break}return i.prev=120,he=t.submitTouchPoint,null,me={wm_order_id_view:Y,touchPoint:he,split:1===ne?1:0},ve={},i.prev=125,ye=fe?de(X):X,i.next=129,ye(me);case 129:ve=i.sent,f.default.raptorSetMetric("MEDPayAPISuccess",1,{operateType:"preview"}),i.next=136;break;case 133:i.prev=133,i.t3=i.catch(125),f.default.raptorSetMetric("MEDPayAPIFail",1,{operateType:"preview",exp_code:i.t3.code||999,exp_msg:i.t3.msg||i.t3.message||"MEDPayAPIFail".concat(JSON.stringify(i.t3))});case 136:if(t.clearLazyLoading(),t.loading(!1),!ve.pay_scheme){i.next=142;break}return f.default.raptorSetMetric("MEDSubmitSuccess",1,{}),(0,p.payMedicareTo)(ve.pay_scheme,"&poi_id=".concat(d,"&poi_id_str=").concat(l,"&pageType=").concat(t.pageType)),i.abrupt("return");case 142:if(!j(ve)){i.next=145;break}return t.setData({mtpayFlag:!0},(function(){t.endSubmit(),ie({event_type:"order",val_bid:"b_a4baybn9",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,custom:{status:0}}}),t.clearShopCartCache(d,l);var e;e=B;var i=F?"/pages/successtip/successtip?mtOrderViewId=".concat(Y):"".concat(e,"/package/order-info/order-info?pageType=").concat(t.pageType,"&order_id=").concat($,"&poi_id=").concat(d,"&poi_id_str=").concat(l||"","&view_id=").concat(Y,"&share_coupon_pop=true&from=preview&source_BU=").concat(t.source_BU);be()?(t.isFromZfbWmMpPay=!0,q(r(r({},U),{},{third_trade_no:U.third_trade_no||ve.third_trade_no||""}))):q(r(r({},ve),{},{hash_id:Y,pay_success_url:i}))})),i.abrupt("return");case 145:if(i.prev=145,!fe){i.next=154;break}return"/shangou2","/pages/orders/orders",ke=1===ne?"/pages/orders/orders":"".concat("/shangou2","/package/order-info/order-info?pageType=").concat(t.pageType,"&order_id=").concat($,"&poi_id=").concat(d,"&poi_id_str=").concat(l||"","&view_id=").concat(Y,"&share_coupon_pop=true&from=preview&source_BU=").concat(t.source_BU),i.next=152,(0,x.default)({data:ve,callback_path:ke,tmpl_ids:pe});case 152:i.next=156;break;case 154:return i.next=156,ce(ve);case 156:f.default.raptorSetMetric("MEDRequestPaymentSuccess",1,{operateType:"preview"}),i.next=162;break;case 159:i.prev=159,i.t4=i.catch(145),f.default.raptorSetMetric("MEDRequestPaymentFail",1,{exp_code:i.t4.code||999,exp_msg:i.t4.msg||i.t4.message||JSON.stringify(i.t4),operateType:"preview"});case 162:t.endSubmit(),ie({event_type:"order",val_bid:"b_a4baybn9",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,custom:{status:0}}}),t.clearShopCartCache(d,l),h.default.getCartById(l||d)&&h.default.getCartById(l||d).clear(),ge.clearCartByPoi(d,l,t.operateType),t.clearHashId(),t.clearPatient(),t.clearInquiry(),t.removeMeaaageData(),i.next=179;break;case 173:return i.prev=173,i.t5=i.catch(120),Se=i.t5.code,xe=i.t5.message,t._clearLoading(),Se?(f.default.raptorSetMetric("add-goods-fail-operate",1,{message:xe,code:Se,user:(0,c.getStore)().getState().user}),t._submitFailMetric({message:xe,code:Se}),ie({event_type:"order",val_bid:"b_a4baybn9",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,custom:{status:1}}}),t.alert({message:xe,ok:function(){this.refreshPay()}})):"您已取消支付"===xe?(t.refreshPay(),f.default.raptorSetMetric("MEDSubmitSuccess",1,{}),ie({event_type:"order",val_bid:"b_a4baybn9",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,custom:{status:2}}})):(f.default.reportErrorInfo("pay-fail(personal)",xe),t._submitFailMetric({message:xe,code:Se}),ie({event_type:"order",val_bid:"b_a4baybn9",val_lab:{poi_id:(0,w.default)(d,l),order_id:Y,custom:{status:1}}})),i.abrupt("return");case 179:if(t.clearLazyLoading(),fe){i.next=189;break}return i.prev=181,i.next=184,(0,m.handleSubscribeMessage)(pe,Y);case 184:i.next=189;break;case 186:i.prev=186,i.t6=i.catch(181),console.error(i.t6);case 189:(0,D.clearSgPoiLinkData)({poi_id_str:l}),1===ne?se({url:"/pages/orders/orders",notNeedAdapter:!0}):(De="/package/order-info/order-info?pageType=".concat(t.pageType,"&order_id=").concat($,"&poi_id=").concat(d,"&poi_id_str=").concat(l||"","&view_id=").concat(Y,"&share_coupon_pop=true&from=preview&source_BU=").concat(t.source_BU),t.toOrderDetail(De));case 191:case"end":return i.stop()}}),i,null,[[39,76],[92,98],[120,173],[125,133],[145,159],[181,186]])})))()},toOrderDetail:function(e){if(this.middlePage){var t="".concat(this.middlePage,"?target=").concat(encodeURIComponent(encodeURIComponent(e)));oe({url:"/pages/web-view/web-view?type=DIRECT&redirectUrl=".concat(encodeURIComponent(t))})}else oe({url:e,isPreLoad:!0})},getCpsUnpl:function(){var e,t="";if((e=wx.getStorageSync(u.CPS_UNPL_STORAGE_KEY))&&"object"===i(e)){var a=e.timestamp||0;Date.now()-a<=18e5&&(t=e.value||"")}return t},removeCpsUnpl:function(){wx.getStorageSync(u.CPS_UNPL_STORAGE_KEY)&&wx.removeStorageSync(u.CPS_UNPL_STORAGE_KEY)},_clearLoading:function(){this.loading(!1),this.clearLazyLoading(),this.endSubmit()},getPrescriptionDrugScheme:function(){var e=this.data,t=e.poi_id_str,i=e.previewData.foodlist,a="/sub-drug-inner/prescription-drug/prescription-drug?";try{a+="rx_order_mode=".concat(JSON.parse(this.data.previewData.preview_order_callback_info).rx_order_mode),a+="&poi_id_str=".concat(t);var r=[];i&&i.forEach((function(e){e&&e.rx_flag&&r.push({count:e.count,is_rx:1,sku_id:e.id})})),a+="&medicines=".concat(JSON.stringify(r)),a+="&page_source=1",a+="&order_view_id=".concat(this.hash_id)}catch(e){return f.default.catReportDrug("get-prescriptionDrugScheme-failed",JSON.stringify({error:e.stack,errMsg:e.errMsg||e.message,previewData:this.data.previewData,hashId:this.hash_id}),"warn"),""}return a},onClickHiddenModal:function(){this.setData({previewErrorMsg:""})},_submitFailMetric:function(e){var t=e.message,i=e.code;f.default.raptorSetMetric("MEDSubmitFail",1,{exp_msg:t,exp_code:i})},onClickPayType:function(){var e,t=this,i=this.data.pay_info,a=i.map((function(e){return 1===e.payment_type?"货到付款":"在线支付"}));this.actionSheet({itemList:a,ok:(e=n(o().mark((function e(a){var r,n;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=i[a].payment_type,e.prev=1,e.next=4,t.refresh({payType:r});case 4:e.next=10;break;case 6:e.prev=6,e.t0=e.catch(1),n=e.t0.message,t.toast({message:n});case 10:case"end":return e.stop()}}),e,null,[[1,6]])}))),function(t){return e.apply(this,arguments)})})},parsePhone:function(e){return e&&e.indexOf("_")>-1?{prefix:e.split("_")[0],phone:e.split("_")[1]}:{prefix:86,phone:e}},replaceHighLight:function(e){return e.replace(/<highlight>|<\/highlight>/g,"")},crossBorderClick:function(){var e=this.data.crossBorderData;if(e.cross_cc_toast)this.toast({message:e.cross_cc_toast});else if(e.scheme_name){var t=e.scheme;ne({url:"/pages/web-view/web-view?type=REDIRECT&onHideRemain=1&banReload=true&redirectUrl=".concat(encodeURIComponent(t)),notNeedAdapter:!1})}},handleGroupInfo:function(e){this.group_buy_info=e.group_buy_info||{},this.group_buy_info_time=e.expected_arrival_time||{},this.isFruitGroup=e.group_buy_info&&8===e.group_buy_info.group_buy_mode},appendGroupInfoArgs:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.group_buy_info&&"group_buy_mode"in this.group_buy_info&&e&&(Object.assign(e,this.group_buy_info),t&&this.group_buy_info_time&&Object.assign(e,this.group_buy_info_time))},appendSGJHDArgs:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=this.data.previewData.foodlist[0];e.supply_info_list=JSON.stringify([{supply_poi_id_str:t.supply_poi_id_str,market_place_id:t.market_place_id}])},crossBorder:function(e){var t=this;(e.business_mach_template&&e.business_mach_template.mach_patient_info||[]).forEach((function(e){var i={},a={},r={};try{i=JSON.parse(e.model_data)||{},a=JSON.parse(i.template_data)||{};var o=JSON.parse(e.native_data)||{},n=null;o.mach_template_callback_info&&(n=JSON.parse(o.mach_template_callback_info)||{}),n&&n.cross_boader_data&&(r="string"==typeof n.cross_boader_data?JSON.parse(n.cross_boader_data)||{}:n.cross_boader_data||{})}catch(e){f.default.catReportDrug("cross-border-json-parse-failed",JSON.stringify({error:e.stack,errMsg:e.errMsg||e.message}),"warn")}"supermarket-order-drug-cross-border"===e.model_data_json.template_id&&t.setData({crossBorderData:a,crossBorderNativeData:r})}))},showMedicarePay:function(){var e=this.selectComponent("#medicareCom");e&&e.getChoosePay()},vokeMedicarePay:function(e){var t=this,i=[],a="";(i=e.business_mach_template&&e.business_mach_template.mach_patient_info_wx||[]).length?i.forEach((function(e){if("mach_patient_info_wx"===e.model_id&&e.native_data){var i={};try{i=JSON.parse(e.native_data)}catch(e){}e.native_data_json=i,a=e.native_data_json.pay_scheme;var r=(0,y.getQueryString)(a,"data"),o=(0,y.getQueryString)(a,"wm_poi_id"),n=(0,y.getQueryString)(a,"poi_id_str")||"";t.setData({canVokeMedicarePay:!0,medicareDataString:r,medicarePoiId:o,medicarePoiIdStr:n})}})):this.setData({canVokeMedicarePay:!1,medicarePoiId:"",medicarePoiIdStr:"",medicareDataString:""})},onNormalPay:function(){this.isMedicarePay=!1,this.onClickSubmit(),this.lxNormalPayClick()},onMedicarePay:function(){this.isMedicarePay=!0,this.onClickSubmit()},onRecMedicare:function(e){var t=e.detail;switch("string"==typeof t?t:t.lxkey){case"decisionView":this.lxMedicareDecisionView(t.lxMedicalInsuranceDisplayType);break;case"auth":this.lxMedicareAuthClick();break;case"authView":this.lxMedicareAuthView();break;case"mPay":this.lxMedicarePayClick(t.pay_type)}},handleRxBubble:function(e){if(e.preview_order_callback_info)try{7===(JSON.parse(e.preview_order_callback_info)||{}).rx_order_mode&&wx.setNavigationBarTitle({title:"确认订单"})}catch(e){}},checkUnifyPriceExpHit:function(e){var t=e||{},i=t.price_optimization,a=t.render_foodlist,r=void 0===a?[]:a;return 1===i&&r&&r.length>0},updatePreviewData:function(e){var t=arguments,i=this;return n(o().mark((function a(){var n,s,c,d,p,u,l,_,h,g,m,v,b,y,w,k,S,x,D,C,A,I,T,M,E,O,R,B,F,L,U,N,q,j,G,V,J,H,z,W,X,K,Q,Z,Y,$,te,ie,ae,re,oe,ne,se,ce,de,pe,ue,le,ge,be,ye,we,ke,xe,De,Ce,Pe,Ae,Ie,Te,Me,Ee,Oe,Re;return o().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.length>1&&void 0!==t[1]?t[1]:2,s=t.length>2?t[2]:void 0,c=i.data.hasUndoneAddr||!1,d=i.data.canNotShippingAddr||!1,p=[],u="",a.prev=6,(l=e.address_info)&&(_=i.parsePhone(l.phone),h=_.prefix,g=_.phone,l.phone=g,l.phone_inter_code=h,e.address_info=l),"drug"===i.source_BU&&(m=i.data||{},v=m.previewData,b=(void 0===v?{}:v).address_info||{},y=!!b.id,w=l&&!!l.id,i.lxAddrChooseStyleView(y,w,s)),e.business_mach_template&&i.setPatientId(e.business_mach_template),(p=e.business_mach_template&&e.business_mach_template.mach_patient_info||[]).forEach((function(e){e.model_data_json=JSON.parse(e.model_data)||{},e.template_data_json=JSON.parse(e.model_data_json.template_data),"supermarket-patient-info"===e.model_data_json.template_id&&(e.model_data_json.template_id="mach_drugwx-drug-patient-info-style-1"),4===(JSON.parse(e.model_data_json.template_data)||{}).rx_order_mode&&(i.isCompliance=!0)})),i.handleGroupInfo(e),i.crossBorder(e),i.vokeMedicarePay(e),i.handleRxBubble(e),(k=i.checkUnifyPriceExpHit(e))&&(e.foodlist=e.render_foodlist),e.foodlist.length<=0&&f.default.reportErrorInfo("preview-food-list-no-data",JSON.stringify(e)),e.foodlist.forEach((function(e){var t=e.sub_total_price,i=e.original_price,a=e.count,r=e.food_label_url,o=e.spec,n=e.attrs;e._sub_total_price=he(t),e.spot_price&&(e.spot_price._sub_total_spot_price=he(e.spot_price.total_spot_price),e.spot_price._sub_spot_price=he(e.spot_price.spot_price)),e._sub_original_price=fe(Math.round(100*i)*a),e.food_label_url=_e(r,0,0,"o");var s=[];o&&s.push(o),n.length>0&&(s=s.concat(n.map((function(e){return e.value})))),e.attrInfo=s.length>0?s.join("+"):""})),e.discounts.forEach((function(e){e.icon_url=_e(e.icon_url,0,0,"o")})),e.packing_bag&&(e._packing_bag_fee=he(e.packing_bag.packing_bag_fee),e.packing_bag_fee=e.packing_bag.packing_bag_fee),e._box_total_price=he(e.box_total_price),e._total=he(e.total),e.actual_pay_total=he(e.actual_pay_total),e._shipping_fee=he(e.shipping_fee),e._shipping_fee_rules_url=(e.shipping_fee_info||{}).shipping_fee_charge_rules_url,e._original_price=he(e.original_price),e.total_box_price&&e.total_box_price.activity_total_order_box_price&&(S=e.total_box_price,e.isSGPoi=S&&S.hasOwnProperty("activity_total_order_box_price")&&!(0===S.activity_total_order_box_price&&S.total_box_price),e._packing_total=S.activity_total_order_box_price,e._packing_total_desc=S.activity_total_order_box_price_desc,e._show_fee_rule_modal=S.box_price_items&&S.box_price_items.length||S.activity_packing_bag_price),e.order_delivery_extra_tip&&e.order_delivery_extra_tip.dialog&&(e.order_delivery_extra_tip.dialog.steps||[]).forEach((function(e){var t=ve(e.text),i=t.highlightedText,a=t.cleanText,r=me(a,i)||{},o=r.hasHighLightSection,n=r.firstSection,s=r.secondSection,c=r.thirdSection;o&&(r.sectionList=[n,s,c]),e.highLightInfo=r})),x=Math.round(100*e.original_price)-Math.round(100*e.total),e._discountCents=fe(x),e._discountPrice=fe(x),i.loading(!0),(e.business_type_list||[]).forEach((function(e){1===e.selected&&(i.business_type=e.type)})),D="drug"!==i.source_BU&&!!(Array.isArray(e.foodlist)&&e.foodlist.length&&e.foodlist[0]&&e.foodlist[0].can_add===Se),a.prev=37,2!==e.address_type){a.next=57;break}return C=i.data,A=C.poi_id,I=C.poi_id_str,i.startLazyLoading(),T={type:2,wm_poi_id:A,poi_id_str:I,scene:1},i.appendGroupInfoArgs(T),D&&i.appendSGJHDArgs(T),a.next=46,ee(T);case 46:M=a.sent,f.default.raptorSetMetric("SGWXGetAddressAPIRequestSuccess",1),M.forEach((function(e){var t=i.parsePhone(e.phone),a=t.phone,r=t.prefix;e.phone=a,e.phone_inter_code=r})),c=!!M.filter((function(e){return e.bind_type<11})).length,d=!!M.filter((function(e){return 1!==e.can_shipping})).length,i.clearLazyLoading(),0===M.filter((function(e){return 1===e.can_shipping})).length&&(i.lx_address_type=e.address_type,e.address_type=0),f.default.raptorSetMetric("SGWXAddressSheetRenderSuccess",1),a.next=58;break;case 57:i.lx_address_type=e.address_type;case 58:a.next=65;break;case 60:a.prev=60,a.t0=a.catch(37),"onLoad"===s&&f.default.raptorSetMetric("MED".concat(i.pageTokenMetric,"RenderPageFail"),1,{operateType:i.operateType,exp_code:a.t0.code||-999,exp_msg:a.t0.message||a.t0,current:"0"}),i.clearLazyLoading(),a.t0&&a.t0.code?f.default.raptorSetMetric("SGWXGetAddressAPIRequestFail",1,{code:a.t0.code,message:a.t0.message}):f.default.reportErrorInfo("SGWXGetAddressAPIReqJsError",a.t0);case 65:for(E=i.getSelfpickInfo(e),O=e.payment_info.filter((function(e){var t=e.display_switch,i=e.payment_type;return 1===t&&(1===i||2===i)})),R=[],B=O.length-1;B>-1;--B)F=O[B].payment_type,R.push(F);L=2,L=0===R.length||-1!==R.indexOf(2)?2:R[0],U=-1!==R.indexOf(n)?n:L,N=e.privacy_service,q=void 0===N?{}:N,j=e.template_type,G=e.phone_field,V=e.phone_field.default_values,H=(J=q||{}).privacy_title,z=J.show,W=J.privacy_icon,X=J.privacy_selected,K=J.privacy_open_desc,Q=J.privacy_close_desc,Z=J.privacy_open_snd_desc,Y=J.privacy_close_snd_desc,$=J.privacy_explain_url,i.privacyExplainUrl=$,te=null,ie=i.data.flowerPhonePrefix,i.flowerBookingPhone?(ae=i.data.flowerPhonePrefix,re=i.parsePhone(i.flowerBookingPhone),oe=re.phone,ne=re.prefix,te=oe,ie=ae||ne):!i.isUpdate&&1===j&&G&&V.length>0&&(te=V[0],se=i.parsePhone(V[0]),ce=se.phone,de=se.prefix,te=ce,ie=de),pe={};try{pe=JSON.parse(e.poi_kano_label_info||"{}")}catch(e){}getApp&&getApp()&&"drug"===getApp().___source_BU&&i.setToken({token:e.token});try{ue=(i.order_call_back_info||{}).preview_order_callback_info||"{}",le=JSON.parse(ue),u=le.bizLine}catch(e){}if(ge=pe.kano_tag_extension||{},be=i.data.drugPoiCouponMatrixA,"onLoad"!==s){a.next=88;break}return a.next=87,P.default.isDrugPoiCouponMatrixA(u);case 87:be=a.sent;case 88:if(ye=r(r({isUnifyPriceExp:k,hasUndoneAddr:c,canNotShippingAddr:d,mach_patient_info:p,previewData:e,pay_info:O,payType:U,inited:!0,privacy:r(r({},i.data.privacy),{},{title:H,support:z,icon:W,using:X,openTitle:i.replaceHighLight(K),offTitle:i.replaceHighLight(Q),privacy_open_snd_desc:Z,privacy_close_snd_desc:Y}),isShowFlowerBlock:1===j,flowerPhone:te,flowerPhonePrefix:ie},E),{},{foodToggleWord:"展开更多",moreFoodImgClass:"",kano_tag_extension:ge,poi_kano_label_info:pe,previewBlockLx:{poi_type:ge.poi_type||0},medSubmitText:e.submit_btn_text||"",bizLine:u||i.data.bizLine,drugPoiCouponMatrixA:be,canAdd:D}),e.coupon_info_list.forEach((function(e){switch(e.type){case 0:ye.coupon_info=e;break;case 1:ye.poi_coupon_info=e,i.setData({tempPoicouponViewId:e.selected_coupon_view_id});break;case 2:ye.shipping_coupon_info=e}})),ye.tip="",e.remind_infos.length)for(we=e.remind_infos.length-1;we>-1;--we)2===e.remind_infos[we].behavior_type?(ye.tip=e.remind_infos[we].remind_content,ye.isTipLengthOverTwo=i.calcTwoLineTip(ye.tip)):1===e.remind_infos[we].behavior_type?i.alert({message:e.remind_infos[we].remind_content}):i.toast({message:e.remind_infos[we].remind_content});i.copyFoodList(e.foodlist,2),i.recommend_type=e.address_info.recommend_type||1,i.metricsFMP(ye,{key:"fst"},(function(){i.isUpdate=!0,"onLoad"===s&&i.medQualityReport.reportPageRenderSuccess({bizLine:i.data.bizLine||-1,operateType:i.operateType}),!i._hasReportColdTipView&&wx.createIntersectionObserver&&(i.orderDeliveryObserver=wx.createIntersectionObserver(),i.orderDeliveryObserver.relativeToViewport().observe(".product-delivery-tip-wrapper",(function(){i.lxOrderDeliveryTipView(),i._hasReportColdTipView=!0,i.orderDeliveryObserver.disconnect(),i.orderDeliveryObserver=null})))})),e.support_pay_by_friend&&i.lxSupportPayByFriendView(),i.previewDrugAddressHook(e),a.next=106;break;case 100:a.prev=100,a.t1=a.catch(6),ke=a.t1.code,xe=a.t1.message,De=a.t1.data,Ce=void 0===De?{}:De,"onLoad"===s&&(ke||i.medQualityReport.reportPageRenderFailure({exp_code:ke||-999,exp_msg:xe||a.t1,current:"1",operateType:i.operateType})),1===ke?i.toast({message:xe}):70===ke?(Pe=Ce.button_list,Ae=void 0===Pe?[]:Pe,Ie=Ce.content,Te=void 0===Ie?"":Ie,Me=Ce.title,Ee=void 0===Me?"":Me,Oe=Ae[0]||{},Re=Ae[1]||{},i.confirm({title:Ee,message:Te,textCancel:Re.text||"",textOK:Oe.text||"",onClickCloseButton:function(){},onClickBaseComponent:function(){wx.navigateBack()}})):i.toast({message:"#".concat(ke||-999,"#服务器异常，请稍后")}),i.metricsFMP({inited:!0},{key:"fst"});case 106:i.loading(!1);case 107:case"end":return a.stop()}}),a,null,[[6,100],[37,60]])})))()},setPatientId:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.mach_patient_info;if(t&&t[0]){var i={},a={};try{i=JSON.parse(t[0].model_data),a=JSON.parse(i.template_data)}catch(e){}var r=a,o=r.scheme,n=void 0===o?"":o,s=n.split("patient_id=");if(s.length>1){var c=s[1].split("&")[0];this.patient_id=c,this.setPatient({data:c})}}},onCloseSelfpickTelPrefix:function(){this.setData({openSelfpickTelPrefix:!1})},onCloseFollowerTelPrefix:function(){this.setData({openFollowerTelPrefix:!1})},onSelfpickTelPrefixTap:function(e){var t=e.detail.code;this.setData({"previewData.address_info.phone_inter_code":t,selfpickTelPrefix:t})},onFollowerTelPrefixTap:function(e){var t=e.detail.code;this.setData({flowerPhonePrefix:t}),this.refresh()},getSelfpickInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.business_type_list,i=void 0===t?[]:t,a=e.address_info,r=a.phone,o=a.address,n=a.distance,s=void 0===n?"":n,c=a.phone_inter_code,d=void 0===c?86:c,p=e.expected_arrival_info,u=p.select_view_time,l=p.clickable,_=p.unixtime,f=this.checkIfSupportSelfpick(i),h=this.checkBusinessType(i),g=h.business_type,m=h.isAgreeSelfpick,v=h.agreementUrl;return 3!==this.business_type&&(this.business_type=g),this.isAgreeSelfpick=m,this.agreementUrl=v,{isSelfpick:1===g,isSupportSelfpick:f,distance:s,selfpickShopAddress:o,selfpickTel:r,selfpickTelPrefix:d,isAgreeSelfpick:m,selfpickClickable:!this.isFruitGroup||l,selfpickTime:-1===_?"未选取":u}},checkIfSupportSelfpick:function(e){var t=!1;return e.forEach((function(e){1===e.type&&(t=!0)})),t},checkBusinessType:function(e){var t=0,i=!1,a="";return e.forEach((function(e){1===e.selected&&(t=e.type,i=1===e.self_delivery_agree_selected,a=e.self_delivery_agree_url)})),{business_type:t,isAgreeSelfpick:i,agreementUrl:a}},cacheAddressInfo:[null,null],setCacheAddressInfo:function(e,t){var i=e.address_info,a=e.expected_arrival_info.unixtime;this.cacheAddressInfo[t]={address_info:i,unixtime:a}},getSelfpickArgs:function(){return{business_type:this.business_type,self_delivery_agree_selected:this.isAgreeSelfpick?1:0}},getCacheAddressInfo:function(e){var t=[],i=(this.cacheAddressInfo[e]||t[e]||{}).address_info,a=void 0===i?{}:i,r=a.phone,o=a.phone_inter_code;return String(r).indexOf("_")>-1||(a.phone=86!==Number(o)&&o?"".concat(o,"_").concat(r):r),this.cacheAddressInfo[e]||t[e]},onClickUserInfoHeader:function(e){if(e.target.dataset.action){var t;switch(e.target.dataset.action){case"deliver":t=0;break;case"selfpick":t=1}this.business_type!==t&&(this.setCacheAddressInfo(this.data.previewData,this.business_type),this.refresh({business_type:t}),this.resetAddressExtParams(),this.InitTipMessage())}},InitTipMessage:function(){this.setData({tip:"",isTipLengthOverTwo:!1,formValidState:"",isEditingTel:!1})},onChangeSelfpickTel:function(e){var t=e.detail.value,i=this.data.selfpickTelPrefix;this.isPhoneNumber(i,t)?this.setData(a(a({},"previewData.address_info.phone",i&&86!==Number(i)?"".concat(i,"_").concat(t):t),"selfpickTel",t)):(this.toast({message:"请输入正确的手机号"}),this.setData({selfpickTel:t}))},clickPatientTab:function(e){var t=this;return n(o().mark((function i(){var a,r;return o().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return a=e.detail.scheme,i.prev=1,r=a.replace(/\/(sub-drug\/epidemic)/,"/sub_medicine_pages/medicine/pages/epidemic"),i.next=5,ne({url:"".concat(r,"&true_view_id=").concat(t.view_id),notNeedAdapter:!1});case 5:i.next=10;break;case 7:i.prev=7,i.t0=i.catch(1),ne({url:a});case 10:case"end":return i.stop()}}),i,null,[[1,7]])})))()},clickDrugTab:function(e){var t=this;return n(o().mark((function i(){var a,r,n,s,c,d,p;return o().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return a=e.detail||{},r=a.rx_order_mode,n=void 0===r?void 0:r,s=a.rp_ids,c=void 0===s?[]:s,i.prev=1,i.next=4,$({rp_ids:JSON.stringify(c),rx_order_mode:n});case 4:d=i.sent,t.setData({rpDrugData:d}),i.next=12;break;case 8:i.prev=8,i.t0=i.catch(1),p=i.t0.message,t.toast({message:p});case 12:case"end":return i.stop()}}),i,null,[[1,8]])})))()},clickRpCancel:function(){this.setData({rpDrugData:null})},onSelfpickAgreementChange:function(e){var t=e.detail.value||[],i="web"===this.data.wx_type;return this.isAgreeSelfpick=i?1!==t.length:1===t.length,this.setData({isAgreeSelfpick:this.isAgreeSelfpick}),!1},onClickSelfpickAgreement:function(){var e=this.agreementUrl;e&&ne({url:"/pages/web-view/web-view?type=DIRECT&redirectUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1})},onClickCheckMap:function(){var e=this.data.previewData,t=e.address_info,i=t.latitude,a=t.longitude,r=t.address,o=e.poi_name;wx.authorize({scope:"scope.userLocation",_mt:{sceneToken:"dj-51adee46a1f05274"},success:function(){wx.openLocation({latitude:i/Math.pow(10,6),longitude:a/Math.pow(10,6),name:o,address:r})}})},refresh:function(e){var t=this;return n(o().mark((function i(){var a,r,n,s,d,p,u,l;return o().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(i.prev=0,t.loading(!0),!t.data.addressSelectShow){i.next=5;break}return i.next=5,t.refreshAddresses();case 5:return a=t.orderSubmitArgs(e),r=a.data,n=r.wm_order_pay_type,-1===r.expected_arrival_time&&(a.data.expected_arrival_time=0),s=(0,c.getStore)().getState(),d=s.user.open_id,le(a.data,{wx_pay_params:{openid:d,app_id:(0,c.getAppId)()},unpl:t.unpl||""}),t.addDrugAddressExtParams(a),a.data.wm_poi_id&&a.data.poi_id_str||(a.data.wm_poi_id=t.data.poi_id,a.data.poi_id_str=t.data.poi_id_str),a.data.address_modify=t.address_modify,p=t.data.previewData,"shangou"===t.data.bizLine&&p&&(p.address_info&&(a.data.last_recipient_phone=p.address_info.phone||""),p.business_type_list&&p.business_type_list.length>0&&(u=p.business_type_list.find((function(e){return 1===e.selected})))&&(a.data.last_business_type=u.type||0),p.recommend_coupon_info&&(a.data.recommend_coupon_info=p.recommend_coupon_info||"")),t.startLazyLoading(),i.next=18,W(a);case 18:l=i.sent,t.address_modify=0,t.multi_pn_829=l.multi_pn_829,t.clearLazyLoading(),t.setToken({token:l.token}),"no-address"===t.data.formValidState&&l.address_info.address&&t.setData({formValidState:""}),t.updatePreviewData(l,n,"refresh"),i.next=34;break;case 27:return i.prev=27,i.t0=i.catch(0),t.loading(!1),t.clearLazyLoading(),t.dealSubmitError(i.t0),t.resetAddressExtParams(),i.abrupt("return");case 34:t.loading(!1);case 35:case"end":return i.stop()}}),i,null,[[0,27]])})))()},shipping_coupon_event_buried:function(e,t){var i=[this.data.poi_id,this.data.poi_id_str,t,e.poicoupon_view_id,e.coupon_source],a=i[0],r=i[1],o=i[2],n=i[3],s=i[4];ie({event_type:"view",val_bid:"b_waimai_sg_9knol9tv_mv",val_lab:{poi_id:(0,w.default)(a,r),index:o,custom:{coupon_source:s,coupon_id:n}}})},changeShippingCoupon:function(){var e=this.data,t=e.shippingCouponlist,i=e.shippingCouponModalShown;i||t.valid_coupons&&t.valid_coupons.forEach(this.shipping_coupon_event_buried),this.setData({shippingCouponModalShown:!i})},onSelectShippingCouponOver:function(e){var t=e.currentTarget.dataset.overfrom;this.changeShippingCoupon(),"selectover"===t?(this.setData({"shipping_coupon_info.selected_shipping_coupon_view_id":this.data.tempShippingCoupnViewId}),this.refresh({shipping_coupon_view_id:(this.data.shipping_coupon_info||{}).selected_shipping_coupon_view_id})):this.setData({tempShippingCoupnViewId:(this.data.shipping_coupon_info||{}).selected_shipping_coupon_view_id})},onClickGrabShippingCoupon:function(){var e=this;return n(o().mark((function t(){var i,a,r,n,s,c;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,i=e.getSelectedAddr(),a=e.data.previewData,r={biz_type:2,wm_poi_id:e.data.poi_id,poi_id_str:e.data.poi_id_str,wm_order_pay_type:e.data.payType,original_price:a.original_price,total:a.total,can_use_coupon_price:a.can_use_coupon_price,order_token:a.token,activity_info_for_coupon:a.callback_info?a.callback_info.activity_info_for_coupon:"",shipping_price:a.shipping_fee},(e.getPreviewFoodList()||[]).forEach((function(e,t){r["sku_id_list[".concat(t,"]")]=e.id,r["product_list[".concat(t,"].sku_id")]=e.id,r["product_list[".concat(t,"].num")]=e.count,r["product_list[".concat(t,"].original_price")]=e.original_price})),i&&le(r,{phone:i.phone||"",addr_longitude:i.longitude||0,addr_latitude:i.latitude||0,recipient_name:i.name||"",recipient_address:i.address||""}),f.default.raptorSetMetric("SGWXDeliveryCouponAPIRequest",1),e.appendGroupInfoArgs(r),t.next=11,Y(r);case 11:n=t.sent,f.default.raptorSetMetric("SGWXDeliveryCouponAPIRequestSuccess",1),f.default.raptorSetMetric("SGWXDeliveryCouponRenderStart",1),n.valid_coupons&&n.valid_coupons.forEach((function(t){t.deadline=t.valid_time_desc,t.poi_url=t.icon_url,t.money=e.handleDisCountNum(t.money)})),n.invalid_coupons&&n.invalid_coupons.forEach((function(t){t.deadline=t.valid_time_desc,t.poi_url=t.icon_url,t.money=e.handleDisCountNum(t.money)})),e.setData({shippingCouponlist:n,tempShippingCoupnViewId:(e.data.shipping_coupon_info||{}).selected_shipping_coupon_view_id},(function(){n&&n.valid_coupons&&n.invalid_coupons&&(n.valid_coupons.length>0||n.invalid_coupons.length>0)&&f.default.raptorSetMetric("SGWXDeliveryCouponRenderSuccess",1)})),e.changeShippingCoupon(),t.next=25;break;case 20:t.prev=20,t.t0=t.catch(1),s=t.t0.code,c=t.t0.message,e.toast({message:c}),s?f.default.raptorSetMetric("SGWXDeliveryCouponAPIRequestFailure",1,{code:s,message:c}):f.default.reportErrorInfo("get-shipping-coupon-error",t.t0);case 25:e.loading(!1);case 26:case"end":return t.stop()}}),t,null,[[1,20]])})))()},getPreviewFoodList:function(){var e=this.data.previewData,t=e.order_template_type,i=e.foodlist,a=e.food_group;if(3===t||4===t){var r=a.reduce((function(e,t){return e.concat(t.foodlist||[])}),[]),o=[],n=[];return r.forEach((function(e){o.includes(e.id)||(o.push(e.id),n.push(e))})),n}return i},calcTwoLineTip:function(e){var t=Math.ceil(654/28);return e.replace(/,\.\/\\!'":/g,"").length>t},handleShippingCouponAfterSelect:function(e){var t=e.detail,i=t.coupon,a=t.index,r=t.operate,o=i.poicoupon_view_id,n=i.coupon_source,s=[this.data.poi_id,this.data.poi_id_str,n],c=s[0],d=s[1],p=s[2];f.default.raptorSetMetric("SGWXDeliveryCouponClickStart",1),"add"===r&&(ie({event_type:"click",val_bid:"b_waimai_sg_9knol9tv_mc",val_lab:{poi_id:(0,w.default)(c,d),index:a,custom:{coupon_source:p,coupon_id:o}}}),this.setData({tempShippingCoupnViewId:o||"-1"},(function(){f.default.raptorSetMetric("SGWXDeliveryCouponClickSuccess",1)}))),"remove"===r&&this.setData({tempShippingCoupnViewId:null},(function(){f.default.raptorSetMetric("SGWXDeliveryCouponClickSuccess",1)}))},changeCoupon:function(){var e=this.data.couponModalShown;this.setData({couponModalShown:!e})},loadDisableReason:function(e,t){var i=this;return n(o().mark((function r(){var n,s,c,d,p,u,l,_,f,h,g,m,v,b;return o().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=i.data,s=n.poi_id,c=n.poi_id_str,d=n.previewData,p=d.can_use_coupon_price,u=d.total,l=d.original_price,_=d.token,f=d.callback_info,h=i.getSelectedAddr(),g="",f&&f.activity_info_for_coupon&&(g=f.activity_info_for_coupon),i.loading(!0),r.prev=5,m={wm_poi_id:s,poi_id_str:c,phone:h&&h.phone||"",total:u,original_price:l,can_use_coupon_price:p,order_token:_,coupon_view_id:e,activity_info_for_coupon:g},i.appendGroupInfoArgs(m),r.next=10,Q(m);case 10:v=r.sent,i.setData(a({},"couponDisableReasons[".concat(t,"]"),v)),r.next=18;break;case 14:r.prev=14,r.t0=r.catch(5),b=r.t0.message,i.toast({message:b});case 18:i.loading(!1);case 19:case"end":return r.stop()}}),r,null,[[5,14]])})))()},onClickToggleReason:function(e){var t=e.currentTarget.dataset,i=t.couponid,r=t.key;this.data.couponDisableReasons[r]?this.setData(a({},"couponDisableReasons[".concat(r,"]"),null)):this.loadDisableReason(i,r)},onSelectCoupon:function(e){var t=e.currentTarget.dataset.couponid;f.default.raptorSetMetric("SGWXRedEnvelopeListClickStart",1),this.changeCoupon(),this.refresh({coupon_view_id:t||"-1"}),f.default.raptorSetMetric("SGWXRedEnvelopeListClickSuccess",1)},onClickGrabCoupon:function(){var e=this;return n(o().mark((function t(){var i,a,r,n,s,c,d,p,u,l,_,h,g,m,v,b,y;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,i=e.data,a=i.poi_id,r=i.poi_id_str,n=i.previewData,s=n.can_use_coupon_price,c=n.total,d=n.original_price,p=n.token,u=n.callback_info,l="",u&&u.activity_info_for_coupon&&(l=u.activity_info_for_coupon),_=e.getSelectedAddr(),h={wm_poi_id:a,poi_id_str:r,phone:_&&_.phone||"",total:c,original_price:d,can_use_coupon_price:s,order_token:p,activity_info_for_coupon:l},e.appendGroupInfoArgs(h),f.default.raptorSetMetric("SGWXRedEnvelopeListAPIRequest",1),t.next=11,K(h);case 11:g=t.sent,f.default.raptorSetMetric("SGWXRedEnvelopeListAPIRequestSuccess",1),f.default.raptorSetMetric("SGWXRedEnvelopeListRenderStart",1),m={},g.forEach((function(e){1===e.coupon_valid?m.valid=ye(e.coupon_info_list):2===e.coupon_valid&&(m.invalid=ye(e.coupon_info_list))})),m.valid=m.valid.map((function(e){return Object.assign({use_all_limits_doc:e.use_limits,coupon_display_name:e.title,coupon_valid_time_doc:e.valid_time_desc,order_amount_limit_doc:e.price_limit,brand_coupon_logo_url:e.logo_url,coupon_amount_or_discount:e.amount,coupon_status:e.status-1},e)})),m.invalid=m.invalid.map((function(e){return Object.assign({use_all_limits_doc:e.use_limits,coupon_display_name:e.title,coupon_valid_time_doc:e.valid_time_desc,order_amount_limit_doc:e.price_limit,brand_coupon_logo_url:e.logo_url,coupon_amount_or_discount:e.amount,coupon_status:e.status-1},e)})),e.setData({couponDisableReasons:{},expiredCoupons:null,couponlist:m},(function(){m&&m.invalid&&m.valid&&(m.invalid.length>0||m.valid.length>0)&&f.default.raptorSetMetric("SGWXRedEnvelopeListRenderSuccess",1)})),e.changeCoupon(),t.next=27;break;case 22:t.prev=22,t.t0=t.catch(1),v=t.t0||{},b=v.code,y=v.message,e.toast({message:y}),b?f.default.raptorSetMetric("SGWXRedEnvelopeListAPIRequestFailure",1,{code:b,message:y}):f.default.reportErrorInfo("get-red-coupon-error",t.t0);case 27:e.loading(!1);case 28:case"end":return t.stop()}}),t,null,[[1,22]])})))()},onClickExpireCoupons:function(){var e=this;return n(o().mark((function t(){var i,a,r,n;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,t.next=4,Z({status:5,page_index:0,page_size:20});case 4:if(i=t.sent,a=i.coupon_list,r=i.coupon_total_num,a){t.next=9;break}throw new Error("啊哦, 出错了, 请重试");case 9:a.length>0?e.setData({expiredCoupons:ye(a),expiredCouponCount:r}):e.toast({message:"您的账号没有无效券~"}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(1),n=t.t0.message,e.toast({message:n});case 16:e.loading(!1);case 17:case"end":return t.stop()}}),t,null,[[1,12]])})))()},onFeeRuleClick:function(){var e=this.data.previewData._shipping_fee_rules_url;e&&ne({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1})},onPackFeeRuleClick:function(){this.setData({isShowFeeRule:!0})},onCloseFeeRule:function(){this.setData({isShowFeeRule:!1})},onClickCaution:function(){var e=this.data.previewData.remark_field;getApp().remark_field=e,ne({url:"/package/preview/caution"})},onClickDinersOption:function(){this.setData({dinnerOption:{show:!0,tableware_advocate_tip:this.data.previewData.tableware_advocate_tip,diners_option:this.data.previewData.diners_option}})},copyFoodList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0,i=t>0?e.slice(0,t):e;i.map((function(e){var t=e.product_add_desc;if(t&&t.indexOf("<highlight>")>-1&&(e.product_add_desc=t.split(/<\/*highlight>/)),"string"==typeof e.kano_label_info){var i=null;try{i=JSON.parse(e.kano_label_info)}catch(e){i={}}e.kano_label_info=i}return e})),this.setData({foodlistCopy:i})},onClickFoodToggle:function(){var e=this.data,t=e.previewData.foodlist,i=e.foodlistCopy,a=t.length>i.length;a||this.setData({scrollTop:0}),this.setData({foodToggleWord:a?"点击收起":"展示更多",moreFoodImgClass:a?"trans":""}),this.copyFoodList(t,a?-1:2)},hideOption:function(){this.setData({dinnerOption:{show:!1,tableware_advocate_tip:this.data.previewData.tableware_advocate_tip,diners_option:this.data.previewData.diners_option}})},changeDinerOption:function(e){var t=e.currentTarget.dataset.item;this.setData({diners_option_value:t.description,diners_count:t.count}),this.hideOption()},getTagInfo:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i="";return t&&t.forEach((function(t){var a=t.order_tag_mode,r=t.order_tag_type;e.indexOf(r)>-1&&(i=a)})),"".concat(i)},isPrescription:function(e){var t=!1;return e.forEach((function(e){var i=e.rx_flag;i&&(t=i)})),t},onShowCalled:!1,onShow:function(){var e=this;return n(o().mark((function t(){var i,a,n,s;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,S.getUnplFromRemote)();case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0=(0,S.getUnplFromStorage)();case 6:e.unpl=t.t0,t.next=12;break;case 9:t.prev=9,t.t1=t.catch(0),f.default.reportErrorInfo("get-unpl-failed",t.t1);case 12:if(!e.isFromOtherPay){t.next=17;break}return e.clearLazyLoading(),i="/package/order-info/order-info?view_id=".concat(e.hash_id,"&wm_poi_id=").concat(e.data.poi_id,"&poi_id=").concat(e.data.poi_id,"&poi_id_str=").concat(e.data.poi_id_str||"","&share_coupon_pop=true&from=preview&source_BU=").concat(e.source_BU),e.toOrderDetail(i),t.abrupt("return");case 17:if(a=e.data,n=a.poi_id,s=a.poi_id_str,ae({c_id:"c_cipumt2m",val_lab:{poi_id:(0,w.default)(n,s),custom:r(r({},ke),{},{sku_id_list:e.sku_id_list,unpl:e.unpl||""})}}),e.onShowCalled){t.next=22;break}return e.onShowCalled=!0,t.abrupt("return");case 22:if(e.data.isShowFlowerBlock&&(e.lxFlowerPhoneView(),e.lxFlowerMessageView()),!e.data.mtpayFlag){t.next=28;break}return t.next=26,e.refreshPay();case 26:t.next=30;break;case 28:return t.next=30,e.refresh();case 30:case"end":return t.stop()}}),t,null,[[0,9]])})))()},checkScreen:function(){},onLoad:function(e){var i=e.hash_id,a=e.pageType,r=e.from,o=e.poi_id,n=e.poi_id_str,s=e.act_page_code,c=e.is_di_tui,p=e.operateType;Object.assign(this,{hash_id:i,pageType:a,from:r,is_di_tui:c,operateType:p}),this.medQualityReport.markAPIRequest(),this.act_page_code=s,this.data.poi_id=o,this.data.poi_id_str=n,this.setData({isDirectGoPreview:"new-comer"===r});var u=getApp(),l="";if(l=u.previewData,this.middlePage=l.middlePage,this.medQualityReport.reportPageRenderStart(),this.order_call_back_info=l.callback_info,this.handleGroupInfo(l),this.prescription_info=l.prescription_info||{},d.owlErrorManager.append({pageComponent:"preview",action:"onLoad",extroInfo:{}}),u.previewData=null,!l)return this.alert({message:"获取数据失败"}),void f.default.reportErrorInfo("preview-foodDetailInfo-NoData","previewData为空");1===l.pre_order&&l.expected_arrival_info&&(this.isFruitGroup&&!l.expected_arrival_info.clickable||(l.expected_arrival_info.unixtime=-1));var _=l,h=_.foodlist,g=_.order_tag_infos,m=void 0===g?[]:g;if(ke.is_prescription=this.isPrescription(h||[])||-1,ke.purchase_type=this.getTagInfo([1,2],m)||-1,ke.inquiry_flow_type=-1,m.length){var v,b=t(m);try{for(b.s();!(v=b.n()).done;){var y=v.value;1===y.order_tag_type&&(ke.inquiry_flow_type=y.order_tag_mode)}}catch(e){b.e(e)}finally{b.f()}}this.multi_pn_829=l.multi_pn_829,this.sku_id_list=(l.foodlist||[]).map((function(e){return e.id})),this.updatePreviewData(l,2,"onLoad");var w,k=t(h);try{for(k.s();!(w=k.n()).done;){if(w.value.product_add_desc){this.lxUrgencyView();break}}}catch(e){k.e(e)}finally{k.f()}},onUnload:function(){this.clearPatient(),this.clearInquiry(),this.removeMeaaageData(),C.default.setCloseLoc(!1),this.orderDeliveryObserver&&this.orderDeliveryObserver.disconnect(),this.removeTempCookie()},removeTempCookie:function(){},getReportData:function(){var e=this.data,t=e.poi_id,i=e.poi_id_str,a=this.hash_id;return{cid:"c_ykhs39e",val:{poi_id:(0,w.default)(t,i),order_id:a}}},closeUrgencyTip:function(e){var t=e.currentTarget.dataset.ind,i=this.data.foodlistCopy;i[t].product_add_desc="",this.setData({foodlistCopy:i})},dialogSubmitAction:function(e){3===e.detail.action?(this.confirm_submit=1,this.onClickSubmit(),this.lxGiftlessConfirmClick()):(this.refresh(),this.lxGiftlessBackClick()),this.setData({showGiftsDialog:!1})},previewDrugAddressHook:function(e){this.__init__address||(this.__init__address=!0,e&&e.address_info&&e.address_info.id&&(this.data.isAddressEmpty=!1))},addDrugAddressExtParams:function(e){try{if("drug"===this.source_BU||9===Number(this.buzType)){if(console.log("###",this.data.isSelfpick,this.data.isAddressEmpty,e),!e.data.addr_id||this.data.isSelfpick||!this.data.isAddressEmpty)return;console.log("###添加更新券参数"),this.data.isAddressEmpty=!1,le(e.data,{ext_param:{marketing_input_param_for_update:JSON.stringify({need_auto_recommend_coupon:!0})}})}}catch(e){f.default.reportErrorInfo("add-update-address-ext-error",e.stack)}},resetAddressExtParams:function(){this.data.isAddressEmpty=!0},clearShopCartCache:function(e,t){try{var i=new k.default,a=JSON.parse(i.getItem("localCartData")||"{}");e&&(a[e]=null),t&&(a[t]=null),i.setItem("localCartData",JSON.stringify(a))}catch(e){}},onClickAddFood:function(e){if(e&&e.target&&e.target.dataset&&e.target.dataset.id){var t=this.data.previewData.foodlist.find((function(t){return t.id===e.target.dataset.id}));if(!t)return;this.lxProductCountClick("add",t);var i=t.max_order_count||999,a=t.count+1;if(a>i)return void this.toast({message:"超过购买上限"});this.refresh({newCount:a})}},onClickDelFood:function(e){if(e&&e.target&&e.target.dataset&&e.target.dataset.id){var t=this.data.previewData.foodlist.find((function(t){return t.id===e.target.dataset.id}));if(!t)return;this.lxProductCountClick("del",t);var i=t.min_order_count||1;if(t.count<=i)return void this.toast({message:"低于起购件数"});this.refresh({newCount:t.count-1})}},showBottomDrugColdPopup:function(){var e=this.data.previewData;e.order_delivery_extra_tip&&e.order_delivery_extra_tip.dialog&&this.setData({showDrugColdPopup:!0})},closeBottomDrugColdPopup:function(){this.setData({showDrugColdPopup:!1})}};(0,c.InitPage)(V(xe,J,ue((function(e){var t=e.poi;return{poi_id:t.id,poi_id_str:t.poi_id_str,cautionValue:e.purchase.caution}}),(function(e){return{setToken:function(t){return e((0,_.setToken)(t))},dispatchAddrEdit:function(t){return e((0,l.set)(t))},setRecipient:function(t){return e((0,_.setRecipient)(t))},setPatient:function(t){return e((0,_.setPatient)(t))},clearPatient:function(){e((0,_.clearPatient)())},clearInquiry:function(){e((0,_.clearInquiry)())}}})),pe,v.default,g.default,re));
},{isPage:true,isComponent:true,currentFile:'package/preview/preview.js'});require("package/preview/preview.js");$gwx1_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_46 || [];
function gz$gwx1_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'promotion']],[3,'icon_url']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_46=true;
var x=['./package/preview/promotion-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_46_1()
var xQ3=_v()
_(r,xQ3)
if(_oz(z,0,e,s,gg)){xQ3.wxVkey=1
}
xQ3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/promotion-detail/index.wxml'] = [$gwx1_XC_46, './package/preview/promotion-detail/index.wxml'];else __wxAppCode__['package/preview/promotion-detail/index.wxml'] = $gwx1_XC_46( './package/preview/promotion-detail/index.wxml' );
	;__wxRoute = "package/preview/promotion-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/promotion-detail/index.js";define("package/preview/promotion-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{promotion:{type:Object,value:{}}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/promotion-detail/index.js'});require("package/preview/promotion-detail/index.js");$gwx1_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_47 || [];
function gz$gwx1_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'needShowEntrance']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'showSelectModal']],[[7],[3,'needShowModal']]],[[7],[3,'openTelPrefix']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'prefixList']])
Z([[7],[3,'item']])
Z([3,'onPrefixTap'])
Z([a,[3,'prefix-item '],[[2,'?:'],[[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'currPrefix']]]],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'code']]]]],[1,'hight-light'],[1,'']]])
Z(z[6])
Z([[2,'==='],[[2,'~'],[[2,'~'],[[7],[3,'currPrefix']]]],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'code']]]]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_47=true;
var x=['./package/preview/select-phone-prefix/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_47_1()
var fS3=_n('view')
_rz(z,fS3,'class',0,e,s,gg)
var cT3=_v()
_(fS3,cT3)
if(_oz(z,1,e,s,gg)){cT3.wxVkey=1
}
var hU3=_v()
_(fS3,hU3)
if(_oz(z,2,e,s,gg)){hU3.wxVkey=1
var cW3=_v()
_(hU3,cW3)
var oX3=function(aZ3,lY3,t13,gg){
var b33=_mz(z,'view',['bindtap',7,'class',1,'data-item',2],[],aZ3,lY3,gg)
var o43=_v()
_(b33,o43)
if(_oz(z,10,aZ3,lY3,gg)){o43.wxVkey=1
}
o43.wxXCkey=1
_(t13,b33)
return t13
}
cW3.wxXCkey=2
_2z(z,5,oX3,e,s,gg,cW3,'item','index','{{item}}')
}
var oV3=_v()
_(fS3,oV3)
if(_oz(z,11,e,s,gg)){oV3.wxVkey=1
}
cT3.wxXCkey=1
hU3.wxXCkey=1
oV3.wxXCkey=1
_(r,fS3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/select-phone-prefix/index.wxml'] = [$gwx1_XC_47, './package/preview/select-phone-prefix/index.wxml'];else __wxAppCode__['package/preview/select-phone-prefix/index.wxml'] = $gwx1_XC_47( './package/preview/select-phone-prefix/index.wxml' );
	;__wxRoute = "package/preview/select-phone-prefix/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/select-phone-prefix/index.js";define("package/preview/select-phone-prefix/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({data:{showSelectModal:!1},properties:{currPrefix:{type:String,value:86},needShowModal:{type:Boolean,value:!0},needShowEntrance:{type:Boolean,value:!0},openTelPrefix:{type:Boolean,value:!1,observer:function(e){this.setData({showSelectModal:e})}},prefixList:{type:Object,value:[{code:86,text:"中国大陆 +86"},{code:852,text:"中国香港 +852"},{code:853,text:"中国澳门 +853"},{code:886,text:"中国台湾 +886"}]}},methods:{onPrefixTap:function(e){var t=e.currentTarget.dataset.item;this.openPrefixModal(),this.triggerEvent("onPrefixTap",t)},onCloseModal:function(e){this.triggerEvent("onCloseModal",e)},openPrefixModal:function(){var e=this.data,t=e.showSelectModal,o=e.needShowModal;t?this.onCloseModal():this.triggerEvent("onOpenPrefixModal"),o&&this.setData({showSelectModal:!t})}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/select-phone-prefix/index.js'});require("package/preview/select-phone-prefix/index.js");$gwx1_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_48 || [];
function gz$gwx1_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_48=true;
var x=['./package/preview/tag/tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_48_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/tag/tag.wxml'] = [$gwx1_XC_48, './package/preview/tag/tag.wxml'];else __wxAppCode__['package/preview/tag/tag.wxml'] = $gwx1_XC_48( './package/preview/tag/tag.wxml' );
	;__wxRoute = "package/preview/tag/tag";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/tag/tag.js";define("package/preview/tag/tag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{content:{type:String,value:"{}",observer:function(e){this.renderTag(e)}}},data:{parsedConfig:{}},lifetimes:{attached:function(){this.renderTag(this.data.content)}},methods:{renderTag:function(e){var r={borderColor:"#AE7719",color:"#9F6501",text:""};try{var t=JSON.parse(e);t.color&&(r.color=t.color),t.borderColor&&(r.borderColor=t.borderColor),t.text&&(r.text=t.text)}catch(e){}this.setData({parsedConfig:r})}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/tag/tag.js'});require("package/preview/tag/tag.js");$gwx1_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_49 || [];
function gz$gwx1_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_49=true;
var x=['./package/shop-inner-search/error-content/error-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shop-inner-search/error-content/error-content.wxml'] = [$gwx1_XC_49, './package/shop-inner-search/error-content/error-content.wxml'];else __wxAppCode__['package/shop-inner-search/error-content/error-content.wxml'] = $gwx1_XC_49( './package/shop-inner-search/error-content/error-content.wxml' );
	;__wxRoute = "package/shop-inner-search/error-content/error-content";__wxRouteBegin = true;__wxAppCurrentFile__="package/shop-inner-search/error-content/error-content.js";define("package/shop-inner-search/error-content/error-content.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{text:{type:String,value:""}}});
},{isPage:false,isComponent:true,currentFile:'package/shop-inner-search/error-content/error-content.js'});require("package/shop-inner-search/error-content/error-content.js");$gwx1_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_50 || [];
function gz$gwx1_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'hotKeywordList']],[[6],[[7],[3,'hotKeywordList']],[3,'length']]])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'hotKeywordList']])
Z([[7],[3,'idx']])
Z([3,'onClickHotKeyword'])
Z([3,'onHotKeywordShow'])
Z([3,'keyword-item'])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[2,'&&'],[[7],[3,'historyKeywordList']],[[6],[[7],[3,'historyKeywordList']],[3,'length']]])
Z(z[1])
Z(z[2])
Z([[7],[3,'historyKeywordList']])
Z(z[4])
Z([3,'onClickHistoryKeyword'])
Z([3,'onHistoryKeywordShow'])
Z(z[7])
Z(z[4])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_50=true;
var x=['./package/shop-inner-search/guide-content/guide-content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_50_1()
var c83=_n('view')
var h93=_v()
_(c83,h93)
if(_oz(z,0,e,s,gg)){h93.wxVkey=1
var cA4=_v()
_(h93,cA4)
var oB4=function(aD4,lC4,tE4,gg){
var bG4=_mz(z,'keyword-item',['bind:onClickKeywordItem',5,'bind:onKeywordItemShow',1,'class',2,'index',3,'text',4],[],aD4,lC4,gg)
_(tE4,bG4)
return tE4
}
cA4.wxXCkey=4
_2z(z,3,oB4,e,s,gg,cA4,'item','idx','{{idx}}')
}
var o03=_v()
_(c83,o03)
if(_oz(z,10,e,s,gg)){o03.wxVkey=1
var oH4=_v()
_(o03,oH4)
var xI4=function(fK4,oJ4,cL4,gg){
var oN4=_mz(z,'keyword-item',['bind:onClickKeywordItem',15,'bind:onKeywordItemShow',1,'class',2,'index',3,'text',4],[],fK4,oJ4,gg)
_(cL4,oN4)
return cL4
}
oH4.wxXCkey=4
_2z(z,13,xI4,e,s,gg,oH4,'item','idx','{{idx}}')
}
h93.wxXCkey=1
h93.wxXCkey=3
o03.wxXCkey=1
o03.wxXCkey=3
_(r,c83)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shop-inner-search/guide-content/guide-content.wxml'] = [$gwx1_XC_50, './package/shop-inner-search/guide-content/guide-content.wxml'];else __wxAppCode__['package/shop-inner-search/guide-content/guide-content.wxml'] = $gwx1_XC_50( './package/shop-inner-search/guide-content/guide-content.wxml' );
	;__wxRoute = "package/shop-inner-search/guide-content/guide-content";__wxRouteBegin = true;__wxAppCurrentFile__="package/shop-inner-search/guide-content/guide-content.js";define("package/shop-inner-search/guide-content/guide-content.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("./guide-content-log.js")),e={properties:{poiId:{type:String,value:"",observer:function(e){this.log?this.log.updatePoiId(e,this.properties.poiIdStr):this.log=new t.default(e,this.properties.poiIdStr)}},poiIdStr:{type:String,value:"",observer:function(e){this.log?this.log.updatePoiId(this.properties.poiId,e):this.log=new t.default(this.properties.poiId,e)}},hotKeywordList:{type:Array,value:[],observer:function(){var t=this;setTimeout((function(){wx.createIntersectionObserver(t).relativeToViewport().observe(".keyword-area",(function(){wx.createSelectorQuery().in(t).select("#hotwords").boundingClientRect((function(e){e&&(t.bottom=e.bottom)})).exec()}))}),0)}},historyKeywordList:{type:Array,value:[]}},created:function(){this.log||(this.log=new t.default(this.data.poiId,this.data.poiIdStr))},ready:function(){},methods:{onHotKeywordShow:function(t){var e=t.detail,o=e.index,i=e.text;e.top>this.bottom||this.log.hotKeywordShow(i,o)},onClickHotKeyword:function(t){var e=t.detail,o=e.index,i=e.text;this.log.hotKeywordClick(i,o),this.triggerEvent("onClickHotKeyword",{text:i,index:parseInt(o,10)})},onHistoryKeywordShow:function(t){var e=t.detail,o=e.index,i=e.text;this.log.historyKeywordShow(i,o)},onClickHistoryKeyword:function(t){var e=t.detail,o=e.index,i=e.text;this.log.historyKeywordClick(i,o),this.triggerEvent("onClickHistoryKeyword",{text:i,index:parseInt(o,10)})},onClickClearHistory:function(){this.log.historyClearClick(),this.triggerEvent("onClickClearHistory")}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component(e);
},{isPage:false,isComponent:true,currentFile:'package/shop-inner-search/guide-content/guide-content.js'});require("package/shop-inner-search/guide-content/guide-content.js");$gwx1_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_51 || [];
function gz$gwx1_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickKeyword'])
Z([3,'keyword-item'])
Z([3,'h56'])
Z([[7],[3,'text']])
Z([3,'weak'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_51=true;
var x=['./package/shop-inner-search/guide-content/keyword-item/keyword-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_51_1()
var oP4=_mz(z,'flash-button',['bind:onPress',0,'class',1,'size',1,'text',2,'type',3],[],e,s,gg)
_(r,oP4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shop-inner-search/guide-content/keyword-item/keyword-item.wxml'] = [$gwx1_XC_51, './package/shop-inner-search/guide-content/keyword-item/keyword-item.wxml'];else __wxAppCode__['package/shop-inner-search/guide-content/keyword-item/keyword-item.wxml'] = $gwx1_XC_51( './package/shop-inner-search/guide-content/keyword-item/keyword-item.wxml' );
	;__wxRoute = "package/shop-inner-search/guide-content/keyword-item/keyword-item";__wxRouteBegin = true;__wxAppCurrentFile__="package/shop-inner-search/guide-content/keyword-item/keyword-item.js";define("package/shop-inner-search/guide-content/keyword-item/keyword-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{index:{type:Number,value:0},text:{type:String,value:""}},ready:function(){var e=this;wx.createIntersectionObserver&&setTimeout((function(){e.createIntersectionObserver().relativeToViewport().observe(".keyword-item",(function(t){if(t&&t.boundingClientRect){var i=t.boundingClientRect.top;e.triggerEvent("onKeywordItemShow",{index:e.data.index,text:e.data.text,top:i})}}))}),0)},methods:{onClickKeyword:function(){this.triggerEvent("onClickKeywordItem",{index:this.data.index,text:this.data.text})}}});
},{isPage:false,isComponent:true,currentFile:'package/shop-inner-search/guide-content/keyword-item/keyword-item.js'});require("package/shop-inner-search/guide-content/keyword-item/keyword-item.js");$gwx1_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_52 || [];
function gz$gwx1_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-flex'])
Z([3,'true'])
Z([[2,'==='],[[7],[3,'contentType']],[1,0]])
Z([3,'onClickClearHistory'])
Z([3,'onClickHistoryKeyword'])
Z([3,'onClickHotKeyword'])
Z([[7],[3,'historyKeywordList']])
Z([[7],[3,'hotKeywordList']])
Z([[7],[3,'poiId']])
Z([[7],[3,'poi_id_str']])
Z([[2,'==='],[[7],[3,'contentType']],[1,1]])
Z([3,'spu-container'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'productList']])
Z([[7],[3,'idx']])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'onClickDelFood'])
Z([3,'onClickImmediateBuy'])
Z([3,'onLoginSuccess'])
Z([3,'showModalNonsale'])
Z([3,'showProductInfo'])
Z([[7],[3,'cartCountMap']])
Z(z[15])
Z([[7],[3,'isGatherPoi']])
Z([[7],[3,'unLoginTipText']])
Z([[7],[3,'item']])
Z(z[8])
Z(z[9])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'status']])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']])
Z([[7],[3,'skuCountMap']])
Z([3,'inner-search'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasMore']],[[6],[[7],[3,'productList']],[3,'length']]],[[2,'!'],[[7],[3,'unLoginTipText']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'contentType']],[1,1]],[[7],[3,'unLoginTipText']]])
Z(z[20])
Z(z[26])
Z([[2,'==='],[[7],[3,'contentType']],[1,2]])
Z([[7],[3,'errorText']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'contentType']],[1,1]],[[7],[3,'unLoginTipText']]])
Z(z[20])
Z(z[26])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'contentType']],[1,0]],[[6],[[7],[3,'poiData']],[3,'poi_info']]],[[2,'!'],[[7],[3,'isGatherPoi']]]])
Z([3,'onCartUpdate'])
Z([3,'onLocationOpen'])
Z(z[31])
Z([[7],[3,'lxCartExtraData']])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'poiData']],[3,'poi_info']])
Z([[6],[[7],[3,'poiData']],[3,'shopping_cart']])
Z([[6],[[7],[3,'modalFood']],[3,'activeAttrs']])
Z([[6],[[7],[3,'modalFood']],[3,'activeCount']])
Z([[6],[[7],[3,'modalFood']],[3,'activeSku']])
Z([[6],[[7],[3,'modalFood']],[3,'attrText']])
Z([3,'hideModalFood'])
Z([3,'onClickModalFoodAdd'])
Z([3,'onClickModalFoodBtn'])
Z([3,'onClickModalFoodDel'])
Z([[6],[[7],[3,'modalFood']],[3,'discountInfo']])
Z([[6],[[7],[3,'modalFood']],[3,'lastAction']])
Z([[7],[3,'modalFood']])
Z([[6],[[7],[3,'modalFood']],[3,'original_index']])
Z([[6],[[7],[3,'modalFood']],[3,'price']])
Z([[6],[[7],[3,'modalFood']],[3,'priceOrigin']])
Z([[6],[[7],[3,'modalFood']],[3,'show']])
Z(z[32])
Z([[6],[[7],[3,'modalFood']],[3,'spu']])
Z([[6],[[7],[3,'modalFood']],[3,'unifyPrice']])
Z([3,'hideModalNonsale'])
Z([[6],[[7],[3,'nonsale']],[3,'show']])
Z([[6],[[7],[3,'nonsale']],[3,'status_remind_list']])
Z([[7],[3,'msgRequestArgs']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_52=true;
var x=['./package/shop-inner-search/shop-inner-search.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_52_1()
var aR4=_n('view')
_rz(z,aR4,'class',0,e,s,gg)
var tS4=e_[x[0]].j
var bU4=_n('nav-bar')
_rz(z,bU4,'showBack',1,e,s,gg)
_(aR4,bU4)
var oV4=_n('view')
var xW4=_v()
_(oV4,xW4)
if(_oz(z,2,e,s,gg)){xW4.wxVkey=1
var cZ4=_mz(z,'guide-content',['bind:onClickClearHistory',3,'bind:onClickHistoryKeyword',1,'bind:onClickHotKeyword',2,'historyKeywordList',3,'hotKeywordList',4,'poiId',5,'poiIdStr',6],[],e,s,gg)
_(xW4,cZ4)
}
var oX4=_v()
_(oV4,oX4)
if(_oz(z,10,e,s,gg)){oX4.wxVkey=1
var h14=_n('view')
_rz(z,h14,'class',11,e,s,gg)
var o44=_v()
_(h14,o44)
var l54=function(t74,a64,e84,gg){
var o04=_mz(z,'spuItem',['bind:onClickAddFood',16,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickImmediateBuy',3,'bind:onLoginSuccess',4,'bind:showModalNonsale',5,'bind:showProductInfo',6,'cartCountMap',7,'index',8,'isGatherPoi',9,'isNoLogin',10,'item',11,'poiId',12,'poiIdStr',13,'poiStatus',14,'poiType',15,'skuCountMap',16,'sortName',17],[],t74,a64,gg)
_(e84,o04)
return e84
}
o44.wxXCkey=4
_2z(z,14,l54,e,s,gg,o44,'item','idx','{{idx}}')
var o24=_v()
_(h14,o24)
if(_oz(z,34,e,s,gg)){o24.wxVkey=1
}
var c34=_v()
_(h14,c34)
if(_oz(z,35,e,s,gg)){c34.wxVkey=1
var xA5=_mz(z,'view-more-login-bar',['bind:onLoginSuccess',36,'text',1],[],e,s,gg)
_(c34,xA5)
}
o24.wxXCkey=1
c34.wxXCkey=1
c34.wxXCkey=3
_(oX4,h14)
}
else if(_oz(z,38,e,s,gg)){oX4.wxVkey=2
var oB5=_n('error-content')
_rz(z,oB5,'text',39,e,s,gg)
_(oX4,oB5)
}
var fY4=_v()
_(oV4,fY4)
if(_oz(z,40,e,s,gg)){fY4.wxVkey=1
var fC5=_mz(z,'view-more-login-bar',['bind:onLoginSuccess',41,'text',1],[],e,s,gg)
_(fY4,fC5)
}
xW4.wxXCkey=1
xW4.wxXCkey=3
oX4.wxXCkey=1
oX4.wxXCkey=3
oX4.wxXCkey=3
fY4.wxXCkey=1
fY4.wxXCkey=3
_(aR4,oV4)
var eT4=_v()
_(aR4,eT4)
if(_oz(z,43,e,s,gg)){eT4.wxVkey=1
var cD5=_mz(z,'cart',['bind:onCartUpdate',44,'bind:onLocationOpen',1,'buzType',2,'lxCartExtraData',3,'poiId',4,'poiIdStr',5,'poiInfo',6,'shoppingCart',7],[],e,s,gg)
_(eT4,cD5)
}
var hE5=_mz(z,'modal-food',['activeAttrs',52,'activeCount',1,'activeSku',2,'attrText',3,'bind:hideModalFood',4,'bind:onClickModalFoodAdd',5,'bind:onClickModalFoodBtn',6,'bind:onClickModalFoodDel',7,'discountInfo',8,'lastAction',9,'modalFood',10,'originalIndex',11,'price',12,'priceOrigin',13,'show',14,'skuCountMap',15,'spu',16,'unifyPrice',17],[],e,s,gg)
_(aR4,hE5)
var oF5=_mz(z,'nonsale',['bind:hideModalNonsale',70,'show',1,'statusRemindList',2],[],e,s,gg)
_(aR4,oF5)
_ic(x[1],e_,x[0],e,s,aR4,gg);
var cG5=_n('msg-box')
_rz(z,cG5,'msgRequestArgs',73,e,s,gg)
_(aR4,cG5)
eT4.wxXCkey=1
eT4.wxXCkey=3
tS4.pop()
_(r,aR4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shop-inner-search/shop-inner-search.wxml'] = [$gwx1_XC_52, './package/shop-inner-search/shop-inner-search.wxml'];else __wxAppCode__['package/shop-inner-search/shop-inner-search.wxml'] = $gwx1_XC_52( './package/shop-inner-search/shop-inner-search.wxml' );
	;__wxRoute = "package/shop-inner-search/shop-inner-search";__wxRouteBegin = true;__wxAppCurrentFile__="package/shop-inner-search/shop-inner-search.js";define("package/shop-inner-search/shop-inner-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../adapter/index.js"),i=require("../../utils/array-equal-ignore-order.js"),a=e(require("../utils/infinite-list-utils.js")),s=require("../../actions/user.js"),n=e(require("../../api/current-limiting-utils.js")),d=e(require("../../utils/throttle.js")),c=require("../../components/cart/cart-ui/js/submit.js"),u=require("../../actions/poi.js"),p=e(require("../../utils/business/errorInfoReport.js")),h=require("./utils/unify-price-helper.js"),l=require("../../pages/base.js"),_=require("../../api/index.js"),g=require("./history-keywords-manager.js").default,f=require("../../adapter/index.js"),y=require("../utils/error-code-confirm.js"),S=require("../../constants.js").B_FOOD,w=require("../../weapp-redux/index.js").connect,I=require("../../utils/mix.js"),m=require("../utils/searchHighLight.js"),k=require("./shop-inner-search-log.js"),v=require("../../components/food-count-unit/food-count-unit-require.js"),x=require("../../components/modal-food/modal-food-require.js"),b=require("../../components/modal-nonsale/modal-nonsale-require.js"),D=require("../../components/product-info/product-info-require.js"),P=require("../../utils/ipx.js"),R=require("../utils/isShowRise.js"),C=f.InitPage;C(I(l({pageTokenMetric:"WXShopInnerSearch",data:{isIpx:P(),searchKeywordValue:"",showClearButton:!1,contentType:0,errorText:"抱歉，没有找到相关商品",productList:[],hasMore:!1,hotKeywordList:[],historyKeywordList:[],poiId:"",poi_id_str:"",frontEndIsGatherPoi:"",isGatherPoi:!1,inputFocus:!0,unLoginTipText:"",isNoLogin:!1},searchLoading:!1,pageName:"shop-inner-search",keywordRecord:"",suggestSearchHandler:null,pageIndex:0,poisearch_log_id:0,stid:"",onPreLoad:function(e){var t=e.poi_id,r=e.poi_id_str,o=f.getStore().getState().poi,i=o.id,a=o.poi_id_str;return _.searchInShopHotWords({wmPoiId:t||i,poi_id_str:r||a})},onLoad:function(e){var o=this;return r(t().mark((function r(){var i,a,s,n,d,c,u,p,h,l,_,y,S,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.poi_id,a=void 0===i?"":i,s=e.poi_id_str,n=void 0===s?"":s,d=e.name,c=void 0===d?"":d,u=f.getStore().getState(),p=u.poi,h=p.id,l=p.poi_id_str,_=p.data,y=_,o.poiID=a||h,o.poi_id_str=n||l,y){t.next=9;break}return t.next=8,o.updatePoiData();case 8:y=t.sent;case 9:return o.pageMetricsHandler=o.startMetricsPoint("page_load_speed"),o.poiID=a||h,o.poi_id_str=n||l,f.getUUID().then((function(e){o.uuid=e,o.globalId=o._getGlobalId()})),o.historyKeywordsManager=null,o.historyKeywordsManager=new g("shopInnerSearchHistoryKeywords",o.poiID),o.isSg=y&&y.poi_info&&9!==y.poi_info.buz_type,o.poi_domain_type=y&&y.poi_info?y.poi_info.poi_domain_type:null,S=o.isSg&&1===o.poi_domain_type,o.setData({poiId:o.poiID,poi_id_str:o.poi_id_str,frontEndIsGatherPoi:S,isGatherPoi:S,"loading.show":!1}),o.name=c||y&&y.poi_info&&y.poi_info.name,o.setNavigationBarTitle({title:o.name}),wx.hideShareMenu(),o._loadAndProcessHotWordsData(),t.next=25,o.historyKeywordsManager._initHistoryKeyword();case 25:(w=t.sent)&&o.setData({historyKeywordList:w});case 27:case"end":return t.stop()}}),r)})))()},updatePoiData:function(){var e=this;return r(t().mark((function r(){var o,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o={wm_poi_id:e.poiID,poi_id_str:e.poi_id_str,trace_tag:e.traceTagEnd({tgt_block:S})},t.next=3,_.poiFood(o);case 3:return i=t.sent,e.setPoiID(e.poi_id||e.poiID,e.poi_id_str),e.loadedPoiData(i),t.abrupt("return",i);case 7:case"end":return t.stop()}}),r)})))()},onShow:function(){this.errorCodeConfirmUnfreezeCallback(),this.__pv(this.poiID,this.poi_id_str);var e=getApp();e.afterLoginAction&&"inShopSearch"===e.afterLoginAction&&(e.afterLoginAction="",this.onClickClear(),this.updateRegin())},onHide:function(){this.suggestSearchHandler&&(this.suggestSearchHandler=null,clearTimeout(this.suggestSearchHandler))},onUnload:function(){},updateRegin:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,_.getActivityDialog({key_word:e.keywordRecord,wm_poi_id:e.poiID,poi_id_str:e.poi_id_str,page_type:8});case 2:e._loadAndProcessHotWordsData();case 3:case"end":return t.stop()}}),r)})))()},_navigateToLogin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";f.Login({type:1,afterLoginAction:e,login_entry:1})},onLoginSuccess:function(e){this.setData({unLoginTipText:"",isNoLogin:!1}),"spuItem"!==e.detail&&this.onReachBottom()},onSearchInput:function(e){var t=e.detail.value;t||(this.globalId=this._getGlobalId());var r=(t||"").replace(/\s/g,""),o=!!r;o!==this.showClearButton&&this.setData({showClearButton:o}),r||this.setData({contentType:0,unLoginTipText:""}),r&&r===this.keywordRecord||(this.keywordRecord=r,this.setData({productList:[]}),this._search(r,0))},onClickClear:function(){var e=this;this.globalId=this._getGlobalId(),this._recordAndUpdateHistoryKeywords(),this.keywordRecord="",this.setData({searchKeywordValue:"",showClearButton:!1,contentType:0,hasMore:!1,inputFocus:!1,unLoginTipText:""},(function(){e.setData({inputFocus:!0})}))},onClickSearch:function(){this.data.showClearButton&&this.keywordRecord&&(this.setData({inputFocus:!1}),this._search(this.keywordRecord),this._recordAndUpdateHistoryKeywords())},_search:(0,d.default)((function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;clearTimeout(this.suggestSearchHandler),t&&(0===r?this._loadAndProcessContentData(t,0):this.suggestSearchHandler=setTimeout((function(){e._loadAndProcessContentData(t,0)}),r),this.setData({msgRequestArgs:{key_word:this.keywordRecord,wm_poi_id:this.poiID,poi_id_str:this.poi_id_str,page_type:8}}))}),300),_loadAndProcessHotWordsData:function(){var e=this;return r(t().mark((function r(){var o,i,a,s,n,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,wx.showLoading({title:"加载中...",mask:!0}),t.next=4,e.onPreLoad({poi_id:e.poiID,poi_id_str:e.poi_id_str});case 4:o=t.sent,i=o.hotProductNames,p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopHotWords-Api-Success",1),e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.add({step:"hot_words"}),a=[],i&&i.length&&i.forEach((function(e){e&&a.push({text:e})})),a.length&&e.metricsFMP({hotKeywordList:a},{key:"fst"},(function(){p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopHotWords-Rendered-Success",1)})),t.next=17;break;case 13:t.prev=13,t.t0=t.catch(0),s=t.t0||{},n=s.code,d=s.message,n?p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopHotWords-Api-Fail",1,{code:n,message:d}):p.default.reportErrorInfo("sg-shopInnerSearch-searchInShopHotWords-api-error",t.t0);case 17:return t.prev=17,wx.hideLoading(),e.pageMetricsHandler&&e.pageMetricsHandler.pointId&&e.pageMetricsHandler.end(),t.finish(17);case 21:case"end":return t.stop()}}),r,null,[[0,13,17,21]])})))()},processProductUnifyPrice:function(e){return e[0]&&e[0].unify_price?(e.forEach((function(e){try{var t=(0,h.initUnifyPriceHelper)(e,h.PriceScene.SingleColumnSearchProductCard);Object.assign(e,t)}catch(e){p.default.reportErrorInfo("sg-shopInnerSearch-initUnifyPriceHelper-error",e)}})),e):e},_loadAndProcessContentData:function(){var e=arguments,o=this;return r(t().mark((function r(){var i,s,d,c,u,h,l,_,g,f,y,S,w,I,m,k;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.length>0&&void 0!==e[0]?e[0]:"",s=e.length>1&&void 0!==e[1]?e[1]:-1,d=!(e.length>2&&void 0!==e[2])||e[2],i){t.next=5;break}return t.abrupt("return");case 5:if(!(s<0)){t.next=7;break}return t.abrupt("return");case 7:return t.prev=7,t.t0=o,t.next=11,o._loadContentData({keyword:encodeURIComponent(i),page_index:s,reset:d});case 11:if(t.t1=t.sent,c=t.t0._processContentData.call(t.t0,t.t1)){t.next=15;break}return t.abrupt("return");case 15:u=c.hasMore,h=c.product_spu_list,l=c.backendIsGatherPoi,o.medQualityReport.reportAPIRequestSuccess(),o.medQualityReport.reportPageRenderStart(),o.processProductUnifyPrice(h),_=o.data.productList,d?(_.splice(0,_.length),_=_.concat(h),g={keyword:i,has_result:_&&_.length?1:0,poisearch_log_id:o.poisearch_log_id,poisearch_global_id:o.globalId},o.setData({hasMore:_&&_.length&&u,productList:_,isGatherPoi:o.isSg&&(o.data.frontEndIsGatherPoi||l),contentType:_&&_.length?1:2,errorText:"抱歉，没有找到相关商品",lxCartExtraData:g},(function(){o.medQualityReport.reportPageRenderSuccess(),_&&_.length&&p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopProducts-Rendered-Success",1,{isReset:!0})})),o.__searchResultShow(o.poiID,i,_&&_.length?1:0,o.poisearch_log_id,o.globalId,o.stid,o.poi_id_str)):(f={hasMore:h&&h.length&&u},o.setData(Object.assign(f,a.default.splice(_.length,"productList",h)),(function(){_&&_.length&&p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopProducts-Rendered-Success",1,{isReset:!1})}))),410===c.login_code&&(y=h.length&&u?"登录后查看更多结果":"登录后体验完整服务",o.setData({unLoginTipText:y,isNoLogin:!0})),t.next=33;break;case 24:if(t.prev=24,t.t2=t.catch(7),S=t.t2||{},w=S.code,I=S.data,m=S.message,410!==w){t.next=30;break}return o._navigateToLogin("inShopSearch"),t.abrupt("return");case 30:o.medQualityReport.reportPageRenderFailure({exp_code:w||-1,exp_msg:m||""}),100===w?410===I.login_code?o.setData({unLoginTipText:"登录后体验完整服务",isNoLogin:!0,contentType:2,hasMore:!1,errorText:m}):o.setData({contentType:2,hasMore:!1,errorText:m}):(k=(0,n.default)(w,""))&&wx.showToast({title:k,icon:"none",duration:2e3}),!w&&p.default.reportErrorInfo("sg-shopInnerSearch-searchInShopProducts-error",t.t2);case 33:o.pageIndex=s;case 34:case"end":return t.stop()}}),r,null,[[7,24]])})))()},_loadContentData:function(){var e=arguments,o=this;return r(t().mark((function r(){var i,a,s,n,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.length>0&&void 0!==e[0]?e[0]:{},a=o.globalId||o._getGlobalId(),s={wmPoiId:o.poiID,poi_id_str:o.poi_id_str,tag_id:0,page_size:20,poisearch_global_id:a},!o.isSg){t.next=15;break}n="",t.t0=o.poi_domain_type,t.next=0===t.t0?8:1===t.t0?10:12;break;case 8:return n="normal",t.abrupt("break",14);case 10:return n="gather_poi",t.abrupt("break",14);case 12:return n="unknown",t.abrupt("break",14);case 14:s.poi_type=n;case 15:return t.prev=15,i.reset&&wx.showLoading({title:"加载中...",mask:!0}),o.setData({searchLoading:!0}),o.medQualityReport.markAPIRequest(),t.next=21,_.searchInShopProducts(Object.assign(s,i));case 21:return d=t.sent,p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopProducts-Api-Success",1),t.abrupt("return",d);case 26:throw t.prev=26,t.t1=t.catch(15),o.medQualityReport.reportAPIRequestFailure({exp_code:t.t1.code||-1,exp_msg:t.t1.message||""}),o.errorCodeConfirmShow(t.t1.code),t.t1&&t.t1.code?p.default.raptorSetMetric("SG-ShopInnerSearch-SearchInShopProducts-Api-Fail",1,{code:t.t1.code,message:t.t1.message}):p.default.reportErrorInfo("sg-shopInnerSearch-searchInShopProducts-error",t.t1),t.t1;case 32:return t.prev=32,o.setData({searchLoading:!1}),wx.hideLoading(),t.finish(32);case 36:case"end":return t.stop()}}),r,null,[[15,26,32,36]])})))()},_processContentData:function(e){var t=this;if(!e)return null;if((e.terms&&e.terms[0])!==this.keywordRecord)return null;var r,i,a=e.product_spu_list||[];try{a.forEach((function(e){e.rise=R(e.skus),e.textOriginPrice=""===e.rise?e.skus[0].origin_price:""}))}catch(e){}this.searchProducts({product_spu_list:a}),this.poisearch_log_id=e.log_field&&e.log_field.poisearch_log_id;try{this.stid=e.exp_stids&&(r=e.exp_stids,i="",r.SEARCH_VERTICAL&&JSON.parse(r.SEARCH_VERTICAL.stid_arr).forEach((function(e){i+="SEARCH,VERTICAL,".concat(e.lay_id,",").concat(e.exp_id,",").concat(e.para_id,";")})),i)}catch(e){throw e}return a.forEach((function(e,r){var i=m(e.name,t.keywordRecord);i.hasHighLightSection&&(e.nameSearchResult=i);var a=e.skus&&e.skus[0]&&e.skus[0].supply_poi_sku?e.skus[0].supply_poi_sku:{};e.id?t.__logSearchResultView({keyword:t.keywordRecord,poi_id:t.poiID,index:r,spu_id:e.id,poisearch_log_id:t.poisearch_log_id,poisearch_global_id:t.globalId,stid:t.stid,poi_id_str:t.poi_id_str,supply_poi_sku:a}):p.default.catReport("shop-inner-search-product-view-miss-data",JSON.stringify({bid:"b_yVBK3",keyword:t.keywordRecord,poi_id:t.poiID,poi_id_str:t.poi_id_str,index:r,spu_info:JSON.stringify(e),poisearch_log_id:t.poisearch_log_id,poisearch_global_id:t.globalId,stid:t.stid,traceId:o.Storage.getStorageSync("ShopInnerSearchTraceId")}),"info")})),{hasMore:e.has_next_page,product_spu_list:a,login_code:e.login_code,backendIsGatherPoi:"true"===e.is_gather_poi}},_getGlobalId:function(){var e=String(Date.now()).substr(4);try{return this.uuid?"".concat(e).concat(Math.abs(this._hashCode(this.uuid))):e}catch(t){return e}},_hashCode:function(e){for(var t=0,r=0,o=(e+="").length,i=0;i<o;i++)t=31*t+e.charCodeAt(r),r+=1,(t>2147483647||t<2147483648)&&(t&=4294967295);return t},onClickFood:function(){this._recordAndUpdateHistoryKeywords()},onClickHotKeyword:function(e){var t=e.detail.text;this.keywordRecord=t,this.setData({searchKeywordValue:t,showClearButton:!0}),this._search(this.keywordRecord),this._recordAndUpdateHistoryKeywords()},onClickHistoryKeyword:function(e){var t=e.detail.text;this.keywordRecord=t,this.setData({searchKeywordValue:t,showClearButton:!0}),this._search(this.keywordRecord),this._recordAndUpdateHistoryKeywords()},onClickClearHistory:function(){this.confirm({message:"清除历史记录？",ok:function(){this.historyKeywordsManager._clearHistoryKeyword(),this.setData({historyKeywordList:[]})}})},_recordAndUpdateHistoryKeywords:function(){if(this.historyKeywordsManager&&this.historyKeywordsManager._recordHistoryKeyword){var e=this.historyKeywordsManager._recordHistoryKeyword(this.data.historyKeywordList,this.keywordRecord);e&&this.setData({historyKeywordList:e})}},onReachBottom:function(){!this.data.hasMore||this.data.isNoLogin||this.data.searchLoading||this._loadAndProcessContentData(this.keywordRecord,this.pageIndex+1,!1)},onSearchBlur:function(){},onCartUpdate:function(e){var t=e.detail,r=t.skuCountMap,o=t.countMap,a=t.productList,s=(this.data||{}).modalFood,n=s||{},d=n.activeSku,c=void 0===d?0:d,u=n.activeAttrs,p=void 0===u?[]:u;(a||[]).forEach((function(e){var t=e.count,r=e.attrs,o=e.sku_id,a=r.map((function(e){return e.id})),n=p.map((function(e){return e.id})),d=(0,i.arraysEqualIgnoreOrder)(a,n);o===c&&d&&(s.activeCount=t)})),this.setData({cart:a,cartCountMap:o,skuCountMap:r,modalFood:s})}}),w((function(e){var t=e.poi;return{poi_id:t.id,poi_id_str:t.poi_id_str,poiData:t.data}}),(function(e){return{setPoiID:function(t,r){e((0,u.setid)({id:t,poi_id_str:r}))},loadedPoiData:function(t){e((0,u.loaded)({data:t}))},searchProducts:function(t){e((0,u.searchProducts)({data:t}))},exitUser:function(t){e((0,s.exit)(t))}}})),x,b,D,v,k,y,c.submitForPage),null);
},{isPage:true,isComponent:true,currentFile:'package/shop-inner-search/shop-inner-search.js'});require("package/shop-inner-search/shop-inner-search.js");$gwx1_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_53 || [];
function gz$gwx1_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCouponModal']])
Z([3,'container'])
Z([3,'modal-content-inner'])
Z([[6],[[6],[[6],[[7],[3,'couponInfo']],[3,'hand_price']],[3,'price_reduce_info']],[3,'length']])
Z(z[3])
Z([3,'index'])
Z([3,'priceItem'])
Z([[6],[[6],[[7],[3,'couponInfo']],[3,'hand_price']],[3,'price_reduce_info']])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[6],[[7],[3,'couponInfo']],[3,'hand_price']],[3,'price_reduce_info']],[3,'length']],[1,1]]])
Z([[6],[[6],[[7],[3,'couponInfo']],[3,'promotion_label_info']],[3,'length']])
Z([3,'coupon-label'])
Z([1,true])
Z([[2,'?:'],[[7],[3,'showMoreCouponLabel']],[[6],[[7],[3,'couponInfo']],[3,'promotion_label_info']],[[12],[[6],[[7],[3,'array']],[3,'slice']],[[5],[[5],[[5],[[6],[[7],[3,'couponInfo']],[3,'promotion_label_info']]],[1,0]],[1,3]]]])
Z([1,false])
Z([[2,'>'],[[6],[[6],[[7],[3,'couponInfo']],[3,'promotion_label_info']],[3,'length']],[1,3]])
Z([[6],[[6],[[7],[3,'couponInfo']],[3,'coupon_tab_info']],[3,'coupon_category_list']])
Z([3,'topIndex'])
Z([3,'couponItem'])
Z(z[15])
Z([[6],[[7],[3,'couponItem']],[3,'category_id']])
Z([[6],[[6],[[7],[3,'couponItem']],[3,'poi_coupon_list']],[3,'length']])
Z(z[5])
Z([3,'coupon'])
Z([[6],[[7],[3,'couponItem']],[3,'poi_coupon_list']])
Z([[6],[[7],[3,'coupon']],[3,'coupon_id']])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'coupon']]],[[8],'coupontype',[1,'poi']]],[[8],'topindex',[[7],[3,'topIndex']]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'coupon-tpl'])
Z([[6],[[6],[[7],[3,'couponItem']],[3,'product_coupon_list']],[3,'length']])
Z(z[5])
Z(z[22])
Z([[6],[[7],[3,'couponItem']],[3,'product_coupon_list']])
Z(z[24])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'coupon']]],[[8],'coupontype',[1,'product']]],[[8],'topindex',[[7],[3,'topIndex']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[26])
Z([[6],[[6],[[7],[3,'couponItem']],[3,'delivery_coupon_list']],[3,'length']])
Z(z[5])
Z(z[22])
Z([[6],[[7],[3,'couponItem']],[3,'delivery_coupon_list']])
Z(z[24])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'coupon']]],[[8],'coupontype',[1,'delivery']]],[[8],'topindex',[[7],[3,'topIndex']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[26])
Z(z[26])
Z([3,'getCoupon'])
Z([3,'appliance-coupon-content'])
Z([[7],[3,'coupontype']])
Z([[7],[3,'index']])
Z([[7],[3,'coupon']])
Z([[7],[3,'topindex']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'coupon_button_text']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_status']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'is_limit_new_user']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'coupon_status']],[1,0]]])
Z([[8],'coupon',[[7],[3,'coupon']]])
Z([3,'coupon-status-img'])
Z(z[51])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_53=true;
var x=['./package/shopping-guide/components/coupon-modal/index.wxml'];d_[x[0]]={}
d_[x[0]]["coupon-tpl"]=function(e,s,r,gg){
var z=gz$gwx1_XC_53_1()
var b=x[0]+':coupon-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./package/shopping-guide/components/coupon-modal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',42,'class',1,'data-coupontype',2,'data-index',3,'data-item',4,'data-topindex',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,48,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,49,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
var cF=_oz(z,51,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,50,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],1,5460)
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-status-img"]=function(e,s,r,gg){
var z=gz$gwx1_XC_53_1()
var b=x[0]+':coupon-status-img'
r.wxVkey=b
gg.f=$gdc(f_["./package/shopping-guide/components/coupon-modal/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_53_1()
var lI5=_v()
_(r,lI5)
if(_oz(z,0,e,s,gg)){lI5.wxVkey=1
var aJ5=_n('view')
_rz(z,aJ5,'class',1,e,s,gg)
var tK5=_n('view')
_rz(z,tK5,'class',2,e,s,gg)
var eL5=_v()
_(tK5,eL5)
if(_oz(z,3,e,s,gg)){eL5.wxVkey=1
var xO5=_v()
_(eL5,xO5)
if(_oz(z,4,e,s,gg)){xO5.wxVkey=1
var oP5=_v()
_(xO5,oP5)
var fQ5=function(hS5,cR5,oT5,gg){
var oV5=_v()
_(oT5,oV5)
if(_oz(z,8,hS5,cR5,gg)){oV5.wxVkey=1
}
oV5.wxXCkey=1
return oT5
}
oP5.wxXCkey=2
_2z(z,7,fQ5,e,s,gg,oP5,'priceItem','index','')
}
xO5.wxXCkey=1
}
var bM5=_v()
_(tK5,bM5)
if(_oz(z,9,e,s,gg)){bM5.wxVkey=1
var lW5=_n('view')
_rz(z,lW5,'class',10,e,s,gg)
var tY5=_mz(z,'sg-dynamic-tag',['actvsExpand',11,'dynamicTags',1,'singleLine',2],[],e,s,gg)
_(lW5,tY5)
var aX5=_v()
_(lW5,aX5)
if(_oz(z,14,e,s,gg)){aX5.wxVkey=1
}
aX5.wxXCkey=1
_(bM5,lW5)
}
var oN5=_v()
_(tK5,oN5)
if(_oz(z,15,e,s,gg)){oN5.wxVkey=1
var eZ5=_v()
_(oN5,eZ5)
var b15=function(x35,o25,o45,gg){
var c65=_v()
_(o45,c65)
if(_oz(z,20,x35,o25,gg)){c65.wxVkey=1
}
var h75=_v()
_(o45,h75)
var o85=function(o05,c95,lA6,gg){
var tC6=_v()
_(lA6,tC6)
var eD6=_oz(z,26,o05,c95,gg)
var bE6=_gd(x[0],eD6,e_,d_)
if(bE6){
var oF6=_1z(z,25,o05,c95,gg) || {}
var cur_globalf=gg.f
tC6.wxXCkey=3
bE6(oF6,oF6,tC6,gg)
gg.f=cur_globalf
}
else _w(eD6,x[0],1,3034)
return lA6
}
h75.wxXCkey=2
_2z(z,23,o85,x35,o25,gg,h75,'coupon','index','{{coupon.coupon_id}}')
c65.wxXCkey=1
var xG6=_v()
_(o45,xG6)
if(_oz(z,27,x35,o25,gg)){xG6.wxVkey=1
}
var oH6=_v()
_(o45,oH6)
var fI6=function(hK6,cJ6,oL6,gg){
var oN6=_v()
_(oL6,oN6)
var lO6=_oz(z,33,hK6,cJ6,gg)
var aP6=_gd(x[0],lO6,e_,d_)
if(aP6){
var tQ6=_1z(z,32,hK6,cJ6,gg) || {}
var cur_globalf=gg.f
oN6.wxXCkey=3
aP6(tQ6,tQ6,oN6,gg)
gg.f=cur_globalf
}
else _w(lO6,x[0],1,3396)
return oL6
}
oH6.wxXCkey=2
_2z(z,30,fI6,x35,o25,gg,oH6,'coupon','index','{{coupon.coupon_id}}')
xG6.wxXCkey=1
var eR6=_v()
_(o45,eR6)
if(_oz(z,34,x35,o25,gg)){eR6.wxVkey=1
}
var bS6=_v()
_(o45,bS6)
var oT6=function(oV6,xU6,fW6,gg){
var hY6=_v()
_(fW6,hY6)
var oZ6=_oz(z,40,oV6,xU6,gg)
var c16=_gd(x[0],oZ6,e_,d_)
if(c16){
var o26=_1z(z,39,oV6,xU6,gg) || {}
var cur_globalf=gg.f
hY6.wxXCkey=3
c16(o26,o26,hY6,gg)
gg.f=cur_globalf
}
else _w(oZ6,x[0],1,3764)
return fW6
}
bS6.wxXCkey=2
_2z(z,37,oT6,x35,o25,gg,bS6,'coupon','index','{{coupon.coupon_id}}')
eR6.wxXCkey=1
return o45
}
eZ5.wxXCkey=2
_2z(z,18,b15,e,s,gg,eZ5,'couponItem','topIndex','{{couponItem.category_id}}')
}
eL5.wxXCkey=1
bM5.wxXCkey=1
bM5.wxXCkey=3
oN5.wxXCkey=1
_(aJ5,tK5)
_(lI5,aJ5)
}
lI5.wxXCkey=1
lI5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shopping-guide/components/coupon-modal/index.wxml'] = [$gwx1_XC_53, './package/shopping-guide/components/coupon-modal/index.wxml'];else __wxAppCode__['package/shopping-guide/components/coupon-modal/index.wxml'] = $gwx1_XC_53( './package/shopping-guide/components/coupon-modal/index.wxml' );
	;__wxRoute = "package/shopping-guide/components/coupon-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/shopping-guide/components/coupon-modal/index.js";define("package/shopping-guide/components/coupon-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../api/index.js");require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{poiId:{type:String,value:""},poiIdStr:{type:String,value:""},isShowCouponModal:{type:Boolean,value:!1},couponInfo:{type:Object,value:{}}},data:{showMoreCouponLabel:!1},ready:function(){},methods:{showMorePromotion:function(){this.triggerEvent("showMorePromotion"),this.setData({showMoreCouponLabel:!this.data.showMoreCouponLabel})},getCoupon:function(a){var r=this;return t(o().mark((function t(){var i,u,c,p,s,l,d,_;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(i=a.currentTarget.dataset,u=i.item,c=i.index,p=i.topindex,s=i.coupontype,l=r.data.couponInfo.coupon_tab_info.coupon_category_list,d="","poi"===s&&(d="poi_coupon_list"),"product"===s&&(d="product_coupon_list"),"delivery"===s&&(d="delivery_coupon_list"),o.prev=6,l&&0===Number(l[p][d][c].coupon_status)){o.next=9;break}return o.abrupt("return");case 9:return r.triggerEvent("getCoupon",{coupon_id:u.coupon_id}),_={wm_poi_id:r.data.poiId,poi_id_str:r.data.poiIdStr,coupon_pool_id:u.coupon_pool_id,activity_id:u.activity_id,coupon_id:u.coupon_id},o.next=13,(0,n.getThisCoupon)(_);case 13:r.setData(e({},"couponInfo.coupon_tab_info.coupon_category_list[".concat(p,"].").concat(d,"[").concat(c,"].coupon_status"),1)),o.next=21;break;case 16:o.prev=16,o.t0=o.catch(6),o.t0&&1===o.t0.code&&r.setData(e({},"couponInfo.coupon_tab_info.coupon_category_list[".concat(p,"].").concat(d,"[").concat(c,"].coupon_status"),4)),o.t0.msg&&r.triggerEvent("getCouponResult",{status:"fail",msg:o.t0.msg}),console.log("领劵失败",o.t0);case 21:case"end":return o.stop()}}),t,null,[[6,16]])})))()},showMoreLabel:function(o){var t=o.currentTarget.dataset.index;this.data.couponLabel[t].needShowMore&&this.setData(e({},"couponLabel[".concat(t,"].showMore"),!this.data.couponLabel[t].showMore))},handleCouponLabel:function(o){if(o){var e=o.promotion_label_info;(e||[]).forEach((function(o){var e=o.sub_tags[1].text.split(";");o.showMore=e.length>2,o.needShowMore=e.length>2,o.sub_tags[1].shortText=e.slice(0,2).join(";")})),this.setData({couponLabel:e})}},openModal:function(){this.triggerEvent("openCouponModal",!1)}}});
},{isPage:false,isComponent:true,currentFile:'package/shopping-guide/components/coupon-modal/index.js'});require("package/shopping-guide/components/coupon-modal/index.js");$gwx1_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_54 || [];
function gz$gwx1_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[2,'||'],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_bg_url']],[[2,'>='],[[6],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_compare_price']],[3,'length']],[1,3]]],[1,'https://s3plus.meituan.net/v1/mss_1ada830d56584ddeae1b0899c231c552/source/INGEE_SOURCEFILE/6259375/ingeetemp/1662111835608/assets/%E7%BC%96%E7%BB%84%208%403x.png'],[1,'https://s3plus.meituan.net/v1/mss_1ada830d56584ddeae1b0899c231c552/source/INGEE_SOURCEFILE/6259375/ingeetemp/1662367602456/assets/%E7%BC%96%E7%BB%84%208%403x.png']],[3,')']])
Z([3,'girdle-left'])
Z([[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'recommend_count']])
Z([[2,'||'],[[2,'&&'],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'origin_price']],[[2,'!=='],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'origin_price']],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'price']]]],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_text']]])
Z([3,'origin-pirce'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'origin_price']],[[2,'!=='],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'origin_price']],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'price']]]])
Z([[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_text']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_compare_price']],[[2,'>='],[[6],[[6],[[6],[[7],[3,'gridleData']],[3,'promotion_info']],[3,'promotion_compare_price']],[3,'length']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_54=true;
var x=['./package/shopping-guide/components/girdle/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_54_1()
var a46=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e66=_n('view')
_rz(z,e66,'class',2,e,s,gg)
var b76=_v()
_(e66,b76)
if(_oz(z,3,e,s,gg)){b76.wxVkey=1
}
var o86=_v()
_(e66,o86)
if(_oz(z,4,e,s,gg)){o86.wxVkey=1
var x96=_n('view')
_rz(z,x96,'class',5,e,s,gg)
var o06=_v()
_(x96,o06)
if(_oz(z,6,e,s,gg)){o06.wxVkey=1
}
var fA7=_v()
_(x96,fA7)
if(_oz(z,7,e,s,gg)){fA7.wxVkey=1
}
o06.wxXCkey=1
fA7.wxXCkey=1
_(o86,x96)
}
b76.wxXCkey=1
o86.wxXCkey=1
_(a46,e66)
var t56=_v()
_(a46,t56)
if(_oz(z,8,e,s,gg)){t56.wxVkey=1
}
t56.wxXCkey=1
_(r,a46)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shopping-guide/components/girdle/index.wxml'] = [$gwx1_XC_54, './package/shopping-guide/components/girdle/index.wxml'];else __wxAppCode__['package/shopping-guide/components/girdle/index.wxml'] = $gwx1_XC_54( './package/shopping-guide/components/girdle/index.wxml' );
	;__wxRoute = "package/shopping-guide/components/girdle/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/shopping-guide/components/girdle/index.js";define("package/shopping-guide/components/girdle/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{gridleData:{type:Object,value:{},observer:function(t){this.handleCountTime(t)}}},data:{countTime:{countHH:"00",countMM:"00",countSS:"00"}},ready:function(){this.handleCountTime(this.data.gridleData)},methods:{countTime:function(){var t=this;this.countTimer=setTimeout((function(){t.countTimer=null;var e=t.lastTime,i=Math.floor(e/3600),n=Math.floor(e%3600/60),o=Math.floor(e%3600%60);i=1===String(i).length?"0".concat(i):i,n=1===String(n).length?"0".concat(n):n,o=1===String(o).length?"0".concat(o):o,t.setData({countTime:{countHH:i,countMM:n,countSS:o}},(function(){t.lastTime=t.lastTime-1,t.lastTime>0?t.countTime():t.setData({isTimeGap:!0})}))}),1e3)},handleCountTime:function(t){if(t.promotion_info&&!this.hasCount){this.hasCount=!0;var e=t.promotion_info,i=e.act_recent_end_time,n=e.server_current_time;n&&i?(this.lastTime=i-n,this.lastTime/3600>48||this.lastTime<=0?this.setData({isTimeGap:!0}):(this.setData({isTimeGap:!1}),this.countTime())):this.setData({isTimeGap:!0})}}}});
},{isPage:false,isComponent:true,currentFile:'package/shopping-guide/components/girdle/index.js'});require("package/shopping-guide/components/girdle/index.js");$gwx1_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_55 || [];
function gz$gwx1_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'sum']],[1,1]],[[2,'!'],[[7],[3,'hideCounter']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_55=true;
var x=['./package/shopping-guide/components/loop-images/loop-images.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_55_1()
var hC7=_v()
_(r,hC7)
if(_oz(z,0,e,s,gg)){hC7.wxVkey=1
}
hC7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shopping-guide/components/loop-images/loop-images.wxml'] = [$gwx1_XC_55, './package/shopping-guide/components/loop-images/loop-images.wxml'];else __wxAppCode__['package/shopping-guide/components/loop-images/loop-images.wxml'] = $gwx1_XC_55( './package/shopping-guide/components/loop-images/loop-images.wxml' );
	;__wxRoute = "package/shopping-guide/components/loop-images/loop-images";__wxRouteBegin = true;__wxAppCurrentFile__="package/shopping-guide/components/loop-images/loop-images.js";define("package/shopping-guide/components/loop-images/loop-images.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{images:{type:Array,value:[],observer:function(e){var r=this;this.setData({sum:e.length}),e&&e.length&&this.createIntersectionObserver&&(this.observer=[],setTimeout((function(){e.forEach((function(e,t){r.observer[t]=r.createIntersectionObserver(),r.observer[t].relativeToViewport().observe(".observer".concat(t),(function(){r.triggerEvent("onLoopImagesShow",{index:t}),r.observer[t]&&r.observer[t].disconnect()}))}))}),0))}},hideCounter:{type:Boolean,value:!1}},data:{current:1,sum:0,showProductTab:!0},ready:function(){},methods:{onImageChange:function(e){var r=e.detail.current;this.setData({current:r+1}),this.triggerEvent("loopImageChange",r+1)}}});
},{isPage:false,isComponent:true,currentFile:'package/shopping-guide/components/loop-images/loop-images.js'});require("package/shopping-guide/components/loop-images/loop-images.js");$gwx1_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_56 || [];
function gz$gwx1_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'pageLoading']]])
Z([3,'page-loading'])
Z([3,'shopping-container'])
Z([3,'top-moduole'])
Z([[6],[[7],[3,'guideModule']],[[7],[3,'HEADER_PIC']]])
Z([3,'onLoopImageChange'])
Z([3,'onLoopImagesShow'])
Z([[7],[3,'showTabs']])
Z([[6],[[6],[[7],[3,'guideModule']],[[7],[3,'HEADER_PIC']]],[3,'pictures']])
Z([[6],[[7],[3,'guideModule']],[[7],[3,'GIRDLE']]])
Z([3,'openCouponModal'])
Z([3,'gridle'])
Z([3,'girdle'])
Z(z[9])
Z([[6],[[7],[3,'guideModule']],[[7],[3,'COUPON']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'COUPON']]],[3,'product_tags']],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'COUPON']]],[3,'product_tags']],[3,'length']]])
Z([[12],[[6],[[7],[3,'array']],[3,'slice']],[[5],[[5],[[5],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'COUPON']]],[3,'product_tags']]],[1,0]],[1,2]]])
Z([1,true])
Z([[6],[[7],[3,'guideModule']],[[7],[3,'PRODUCT_INFO']]])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'onClickDelFood'])
Z([3,'onClickOutOfStock'])
Z([3,'showModalNonsale'])
Z([[7],[3,'cartCountMap']])
Z([3,'detail-item'])
Z([3,'food-count-unit'])
Z(z[18])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'status']])
Z([[7],[3,'skuCountMap']])
Z([[2,'&&'],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[[2,'||'],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[3,'delivery_info']],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[3,'poi_info']]]])
Z([3,'delevery-poi-entry'])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[3,'delivery_info']],[3,'delivery_content']])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[3,'delivery_info']],[3,'delivery_tag']])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DELIVERY']]],[3,'poi_info']],[3,'name']])
Z([[6],[[6],[[7],[3,'guideModule']],[[7],[3,'BRAND']]],[3,'brandPictureUrl']])
Z([[2,'&&'],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'standard_productinfo_list']],[3,'length']]])
Z([3,'product-detail-info'])
Z([3,'product-detail'])
Z([3,'index'])
Z([3,'info'])
Z([[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'standard_productinfo_list']])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,10]],[[2,'&&'],[[2,'>='],[[7],[3,'index']],[1,10]],[[7],[3,'isShowMoreProductInfo']]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'standard_productinfo_list']],[3,'length']],[1,10]],[[2,'!'],[[7],[3,'isShowMoreProductInfo']]]])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'standard_productinfo_ext']],[3,'code_center_desc']])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'pic_content']],[3,'type']],[1,1]])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'DETAIL_INFO']]],[3,'prompt_slogan_info']],[3,'content']])
Z([[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'PRICE_DESC']]],[3,'descList']],[3,'length']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'recomendProduct']],[[6],[[6],[[7],[3,'recomendProduct']],[3,'productList']],[3,'length']]],[[2,'!'],[[7],[3,'shouldHideRecomend']]]])
Z([[9],[[9],[[9],[[9],[[8],'title',[[6],[[7],[3,'recomendProduct']],[3,'name']]],[[8],'spuList',[[6],[[7],[3,'recomendProduct']],[3,'productList']]]],[[8],'skuCountMap',[[7],[3,'skuCountMap']]]],[[8],'cartCountMap',[[7],[3,'cartCountMap']]]],[[8],'poiStatus',[[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'status']]]])
Z([3,'recomend-product'])
Z([3,'add-product-float'])
Z([[2,'!'],[[7],[3,'isShowFloatAdd']]])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'GIRDLE']]],[3,'promotion_info']],[3,'origin_price']],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'GIRDLE']]],[3,'promotion_info']],[3,'origin_price']],[[6],[[6],[[6],[[7],[3,'guideModule']],[[7],[3,'GIRDLE']]],[3,'promotion_info']],[3,'price']]]])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[18])
Z(z[28])
Z(z[29])
Z([[2,'&&'],[[7],[3,'isShowCouponModal']],[[7],[3,'couponInfo']]])
Z([3,'getCoupon'])
Z([3,'getCouponResult'])
Z(z[10])
Z([3,'showMorePromotion'])
Z([[7],[3,'couponInfo']])
Z([[7],[3,'isShowCouponModal']])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'poi_id_str']])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'id']])
Z([[2,'&&'],[[6],[[7],[3,'poiData']],[3,'poi_info']],[[7],[3,'showCart']]])
Z([3,'onCartUpdate'])
Z([3,'onLocationOpen'])
Z([3,'onSubmitBtnClick'])
Z([3,'submitButtonView'])
Z([[6],[[6],[[7],[3,'poiData']],[3,'poi_info']],[3,'buz_type']])
Z(z[17])
Z([3,'guide-page'])
Z(z[73])
Z(z[72])
Z([[6],[[7],[3,'poiData']],[3,'poi_info']])
Z([[6],[[7],[3,'poiData']],[3,'shopping_cart']])
Z([[6],[[7],[3,'modalFood']],[3,'activeAttrs']])
Z([[6],[[7],[3,'modalFood']],[3,'activeCount']])
Z([[6],[[7],[3,'modalFood']],[3,'activeSku']])
Z([[6],[[7],[3,'modalFood']],[3,'attrText']])
Z([3,'hideModalFood'])
Z([3,'onClickModalFoodAdd'])
Z([3,'onClickModalFoodBtn'])
Z([3,'onClickModalFoodDel'])
Z([[6],[[7],[3,'modalFood']],[3,'discountInfo']])
Z([[6],[[7],[3,'modalFood']],[3,'lastAction']])
Z([[7],[3,'modalFood']])
Z([[6],[[7],[3,'modalFood']],[3,'original_index']])
Z([[6],[[7],[3,'modalFood']],[3,'price']])
Z([[6],[[7],[3,'modalFood']],[3,'priceOrigin']])
Z([[6],[[7],[3,'modalFood']],[3,'show']])
Z(z[29])
Z([[6],[[7],[3,'modalFood']],[3,'spu']])
Z([[6],[[7],[3,'modalFood']],[3,'unifyPrice']])
Z([[6],[[7],[3,'shareCanvasConfig']],[3,'show']])
Z([3,'setShareImgUrl'])
Z([[7],[3,'shareCanvasConfig']])
Z([3,'hideModalNonsale'])
Z([[6],[[7],[3,'nonsale']],[3,'show']])
Z([[6],[[7],[3,'nonsale']],[3,'status_remind_list']])
Z(z[50])
Z(z[39])
Z([3,'item'])
Z([[7],[3,'spuList']])
Z(z[39])
Z([3,'onClickProduct'])
Z([a,[3,'reco-food-item reco-food-item-'],[[7],[3,'index']]])
Z(z[116][2])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'promotion_info']])
Z([3,'reco-price-content'])
Z([3,'\x27reco-price-text'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']]]])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([3,'spu'])
Z(z[26])
Z(z[116][2])
Z(z[118])
Z([[7],[3,'poiStatus']])
Z(z[29])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_56=true;
var x=['./package/shopping-guide/index.wxml','./components/page-loading/index.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
d_[x[0]]["recomend-product"]=function(e,s,r,gg){
var z=gz$gwx1_XC_56_1()
var b=x[0]+':recomend-product'
r.wxVkey=b
gg.f=$gdc(f_["./package/shopping-guide/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',115,'class',1,'data-index',2,'data-item',3],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,119,fE,oD,gg)){cI.wxVkey=1
}
var oJ=_n('view')
_rz(z,oJ,'class',120,fE,oD,gg)
var lK=_n('view')
_rz(z,lK,'class',121,fE,oD,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,122,fE,oD,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,123,fE,oD,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
else{aL.wxVkey=2
}
aL.wxXCkey=1
_(oJ,lK)
var eN=_mz(z,'food-count-unit',['bind:onClickAddFood',124,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickOutOfStock',3,'bind:showModalNonsale',4,'cartCountMap',5,'foodItem',6,'id',7,'index',8,'item',9,'poiStatus',10,'skuCountMap',11],[],fE,oD,gg)
_(oJ,eN)
_(oH,oJ)
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,113,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_56_1()
var cE7=e_[x[0]].i
var oF7=e_[x[0]].j
_ai(cE7,x[1],e_,x[0],1,1)
_ic(x[2],e_,x[0],e,s,r,gg);
var lG7=_v()
_(r,lG7)
var aH7=_oz(z,1,e,s,gg)
var tI7=_gd(x[0],aH7,e_,d_)
if(tI7){
var eJ7=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lG7.wxXCkey=3
tI7(eJ7,eJ7,lG7,gg)
gg.f=cur_globalf
}
else _w(aH7,x[0],1,156)
var bK7=_n('view')
_rz(z,bK7,'class',2,e,s,gg)
var oT7=_n('view')
_rz(z,oT7,'class',3,e,s,gg)
var lU7=_v()
_(oT7,lU7)
if(_oz(z,4,e,s,gg)){lU7.wxVkey=1
var bY7=_mz(z,'loop-images',['bind:loopImageChange',5,'bind:onLoopImagesShow',1,'hideCounter',2,'images',3],[],e,s,gg)
_(lU7,bY7)
}
var aV7=_v()
_(oT7,aV7)
if(_oz(z,9,e,s,gg)){aV7.wxVkey=1
var oZ7=_mz(z,'view',['bindtap',10,'class',1,'data-clickfrom',2],[],e,s,gg)
var x17=_n('girdle')
_rz(z,x17,'gridleData',13,e,s,gg)
_(oZ7,x17)
_(aV7,oZ7)
}
var tW7=_v()
_(oT7,tW7)
if(_oz(z,14,e,s,gg)){tW7.wxVkey=1
var o27=_v()
_(tW7,o27)
if(_oz(z,15,e,s,gg)){o27.wxVkey=1
var f37=_mz(z,'sg-dynamic-tag',['dynamicTags',16,'singleLine',1],[],e,s,gg)
_(o27,f37)
}
o27.wxXCkey=1
o27.wxXCkey=3
}
var eX7=_v()
_(oT7,eX7)
if(_oz(z,18,e,s,gg)){eX7.wxVkey=1
var c47=_mz(z,'food-count-unit',['bind:onClickAddFood',19,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickOutOfStock',3,'bind:showModalNonsale',4,'cartCountMap',5,'foodItem',6,'id',7,'item',8,'poiStatus',9,'skuCountMap',10],[],e,s,gg)
_(eX7,c47)
}
lU7.wxXCkey=1
lU7.wxXCkey=3
aV7.wxXCkey=1
aV7.wxXCkey=3
tW7.wxXCkey=1
tW7.wxXCkey=3
eX7.wxXCkey=1
eX7.wxXCkey=3
_(bK7,oT7)
var oL7=_v()
_(bK7,oL7)
if(_oz(z,30,e,s,gg)){oL7.wxVkey=1
var h57=_n('view')
_rz(z,h57,'class',31,e,s,gg)
var o67=_v()
_(h57,o67)
if(_oz(z,32,e,s,gg)){o67.wxVkey=1
var o87=_v()
_(o67,o87)
if(_oz(z,33,e,s,gg)){o87.wxVkey=1
}
o87.wxXCkey=1
}
var c77=_v()
_(h57,c77)
if(_oz(z,34,e,s,gg)){c77.wxVkey=1
}
o67.wxXCkey=1
c77.wxXCkey=1
_(oL7,h57)
}
var xM7=_v()
_(bK7,xM7)
if(_oz(z,35,e,s,gg)){xM7.wxVkey=1
}
var oN7=_v()
_(bK7,oN7)
if(_oz(z,36,e,s,gg)){oN7.wxVkey=1
var l97=_n('view')
_rz(z,l97,'class',37,e,s,gg)
var eB8=_n('view')
_rz(z,eB8,'class',38,e,s,gg)
var xE8=_v()
_(eB8,xE8)
var oF8=function(cH8,fG8,hI8,gg){
var cK8=_v()
_(hI8,cK8)
if(_oz(z,42,cH8,fG8,gg)){cK8.wxVkey=1
}
cK8.wxXCkey=1
return hI8
}
xE8.wxXCkey=2
_2z(z,41,oF8,e,s,gg,xE8,'info','index','')
var bC8=_v()
_(eB8,bC8)
if(_oz(z,43,e,s,gg)){bC8.wxVkey=1
}
var oD8=_v()
_(eB8,oD8)
if(_oz(z,44,e,s,gg)){oD8.wxVkey=1
}
bC8.wxXCkey=1
oD8.wxXCkey=1
_(l97,eB8)
var a07=_v()
_(l97,a07)
if(_oz(z,45,e,s,gg)){a07.wxVkey=1
}
var tA8=_v()
_(l97,tA8)
if(_oz(z,46,e,s,gg)){tA8.wxVkey=1
}
a07.wxXCkey=1
tA8.wxXCkey=1
_(oN7,l97)
}
var fO7=_v()
_(bK7,fO7)
if(_oz(z,47,e,s,gg)){fO7.wxVkey=1
}
var cP7=_v()
_(bK7,cP7)
if(_oz(z,48,e,s,gg)){cP7.wxVkey=1
var oL8=_v()
_(cP7,oL8)
var lM8=_oz(z,50,e,s,gg)
var aN8=_gd(x[0],lM8,e_,d_)
if(aN8){
var tO8=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
oL8.wxXCkey=3
aN8(tO8,tO8,oL8,gg)
gg.f=cur_globalf
}
else _w(lM8,x[0],1,5817)
}
var eP8=_mz(z,'view',['class',51,'hidden',1],[],e,s,gg)
var bQ8=_v()
_(eP8,bQ8)
if(_oz(z,53,e,s,gg)){bQ8.wxVkey=1
}
var oR8=_mz(z,'food-count-unit',['bind:onClickAddFood',54,'bind:onClickChooseFood',1,'bind:onClickDelFood',2,'bind:onClickOutOfStock',3,'bind:showModalNonsale',4,'cartCountMap',5,'foodItem',6,'id',7,'item',8,'poiStatus',9,'skuCountMap',10],[],e,s,gg)
_(eP8,oR8)
bQ8.wxXCkey=1
_(bK7,eP8)
var hQ7=_v()
_(bK7,hQ7)
if(_oz(z,65,e,s,gg)){hQ7.wxVkey=1
var xS8=_mz(z,'coupon-modal',['bind:getCoupon',66,'bind:getCouponResult',1,'bind:openCouponModal',2,'bind:showMorePromotion',3,'couponInfo',4,'isShowCouponModal',5,'poiIdStr',6,'poiId',7],[],e,s,gg)
_(hQ7,xS8)
}
var oR7=_v()
_(bK7,oR7)
if(_oz(z,74,e,s,gg)){oR7.wxVkey=1
var oT8=_mz(z,'cart',['bind:onCartUpdate',75,'bind:onLocationOpen',1,'bind:onSubmitBtnClick',2,'bind:submitButtonView',3,'buzType',4,'needGetCoupons',5,'pageName',6,'poiId',7,'poiIdStr',8,'poiInfo',9,'shoppingCart',10],[],e,s,gg)
_(oR7,oT8)
}
var fU8=_mz(z,'modal-food',['activeAttrs',86,'activeCount',1,'activeSku',2,'attrText',3,'bind:hideModalFood',4,'bind:onClickModalFoodAdd',5,'bind:onClickModalFoodBtn',6,'bind:onClickModalFoodDel',7,'discountInfo',8,'lastAction',9,'modalFood',10,'originalIndex',11,'price',12,'priceOrigin',13,'show',14,'skuCountMap',15,'spu',16,'unifyPrice',17],[],e,s,gg)
_(bK7,fU8)
var cS7=_v()
_(bK7,cS7)
if(_oz(z,104,e,s,gg)){cS7.wxVkey=1
var cV8=_mz(z,'share-canvas',['bindtempfile',105,'config',1],[],e,s,gg)
_(cS7,cV8)
}
var hW8=_mz(z,'nonsale',['bind:hideModalNonsale',107,'show',1,'statusRemindList',2],[],e,s,gg)
_(bK7,hW8)
oL7.wxXCkey=1
xM7.wxXCkey=1
oN7.wxXCkey=1
fO7.wxXCkey=1
cP7.wxXCkey=1
hQ7.wxXCkey=1
hQ7.wxXCkey=3
oR7.wxXCkey=1
oR7.wxXCkey=3
cS7.wxXCkey=1
cS7.wxXCkey=3
_(r,bK7)
cE7.pop()
oF7.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/shopping-guide/index.wxml'] = [$gwx1_XC_56, './package/shopping-guide/index.wxml'];else __wxAppCode__['package/shopping-guide/index.wxml'] = $gwx1_XC_56( './package/shopping-guide/index.wxml' );
	;__wxRoute = "package/shopping-guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/shopping-guide/index.js";define("package/shopping-guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),i=require("../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/defineProperty"),a=require("../../adapter/index.js"),r=require("../../api/index.js"),s=require("../../components/cart/cart-ui/operate.js"),u=e(require("../../components/cart/cart-manager/index.js")),d=e(require("../../pages/base.js")),c=require("../../actions/poi.js"),p=require("./data-process.js"),_=e(require("./log.js")),g=require("../../constants.js").FOOD_IMG_DEFAULT,l=require("../../utils/mix.js"),h=require("../../weapp-redux/index.js").connect,f=require("../../components/food-count-unit/food-count-unit-require.js"),m=require("../../components/modal-food/modal-food-require.js"),v=require("../../components/modal-nonsale/modal-nonsale-require.js"),I="sm_type_wxapp_shopping_guide_header_pic",w="sm_type_wxapp_shopping_guide_girdle",x="sm_type_wxapp_shopping_guide_coupon",C="sm_type_wxapp_shopping_guide_productinfo",k="sm_type_wxapp_shopping_guide_delivery",D="sm_type_wxapp_shopping_guide_brand",P="sm_type_wxapp_shopping_guide_detail_info",S="sm_type_wxapp_shopping_guide_price_desc",y="sm_type_wxapp_shopping_guide_add",b=a.wxAPI.navigateBack,A=a.wxAPI.navigateTo,M=n(n(n(n(n(n(n(n(n({},I,p.header_pic),w,p.guide_girdle),x,p.guide_coupon),C,p.guide_productinfo),k,p.guide_delivery),D,p.guide_brand),P,p.guide_detail_info),S,p.guide_price_desc),y,p.guide_add),L={data:{pageLoading:{show:!0}},pageName:"shopping-guide",observerRecomend:function(){var e=this,t=[];this.data.recomendProduct.productList.forEach((function(i,o){t[o]=e.createIntersectionObserver(),t[o].relativeToViewport().observe(".reco-food-item-".concat(o),(function(t){t.intersectionRatio>0&&e._lxRecomendProductView(i)}))}))},onHideAddBtn:function(){var e=this;this.createIntersectionObserver().relativeToViewport().observe("#product-mouth-add",(function(t){var i=t.intersectionRatio;(void 0===i?0:i)<=0?e.setData({isShowFloatAdd:!0}):e.setData({isShowFloatAdd:!1})}))},setCurrPageStack:function(){var e=getCurrentPages();this.setData({shouldHideRecomend:e.length>=6})},onLoad:function(e){this.loading(!1),this.setCurrPageStack(),this.pathQuery=e,this.setData({HEADER_PIC:I,GIRDLE:w,COUPON:x,PRODUCT_INFO:C,DELIVERY:k,BRAND:D,DETAIL_INFO:P,PRICE_DESC:S,ADD:y}),a.eventBus.off("user:login",this.loginReload),a.eventBus.on("user:login",this.loginReload),this.reload(),getApp().sg_shopping_guide_data={brandOwnerId:e.agencyId,pageSource:e.page_source}},getRecomend:function(){var e=this;return o(i().mark((function t(){var o,n,a,s,u,d,c,p,_,g,l,h;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=e.pathQuery,n=o.poi_id,a=o.poi_id_str,s=o.spu_id,u=o.sku_id,d=o.page_source,c=o.agencyId,p=o.salesId,_=o.unionId,g=JSON.stringify({wm_poi_id:n,poi_id_str:a,spu_id:s,sku_id:u,page_source:d,brand_owner_id:c,extraCondition:{AGENCYID:c,SALESID:p,UNIONID:_}}),t.next=5,(0,r.shoppingGuideRecomend)({params:g});case 5:l=t.sent,(h=l.blocks)&&h.list&&h.list.data&&(e.trace_id=h.list.data.rankTraceId,(h.list.data.productList||[]).forEach((function(e){e.isRecomend=!0})),e.coverGuideProduct({product_spu_list:h.list.data.productList||[]}),e.setData({recomendProduct:h.list.data},(function(){e.data.recomendProduct&&e.data.recomendProduct.productList&&e.data.recomendProduct.productList.length&&!e.data.shouldHideRecomend&&setTimeout((function(){e.observerRecomend()}),200)}))),t.next=13;break;case 10:throw t.prev=10,t.t0=t.catch(0),t.t0;case 13:case"end":return t.stop()}}),t,null,[[0,10]])})))()},getCouponInfo:function(){var e=this;return o(i().mark((function t(){var o,n,a,s,u,d,c;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.pathQuery,n=o.poi_id_str,a=o.poi_id,s=o.spu_id,u=o.sku_id,d=o.page_source,t.prev=1,t.next=4,(0,r.shoppingCoupon)({poi_id_str:n,wm_poi_id:a,spu_id:s,sku_id:u,page_source:d});case 4:c=t.sent,e.setData({couponInfo:c}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(1),console.log("======shoppingCoupon",t.t0);case 11:case"end":return t.stop()}}),t,null,[[1,8]])})))()},getCouponResult:function(e){var t=e.detail.msg;this.toast({message:t})},onClickProduct:function(e){var t=e.currentTarget.dataset,i=t.item,o=t.index,n=this.pathQuery,a=n.poi_id,r=n.poi_id_str,s=n.page_source,u=n.agencyId,d=n.salesId,c=n.unionId;this.__lxRecomendProductClick(o,i.id);var p=i.skus[0].id;A({url:"/package/shopping-guide/index?poi_id=".concat(a,"&poi_id_str=").concat(r||"","&spu_id=").concat(i.id,"&sku_id=").concat(p,"&page_source=").concat(s,"&agencyId=").concat(u,"&salesId=").concat(d,"&unionId=").concat(c,"&notNeedAdd=1")})},backPoi:function(){this._lxPoiEntryClick(),b()},onUnload:function(){var e=getCurrentPages();e[e.length-2].isFromShoppingGuide=!0},isSameInProduct:function(e,t){var i=!1;return e&&t&&t.length&&t.forEach((function(t){String(t.id)===String(e)&&(i=!0)})),i},autoAdd:function(e){var t=this;return o(i().mark((function o(){var n,a,r,d,c,p;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(t.hasAutoAdd=!0,n=e.id,a=e.attrs,r=e.skus,d=u.default.getCartById(t.data.poiData.poi_info.poi_id_str||t.data.poiData.poi_info.id),c=null,!d||1===Number(t.pathQuery.notNeedAdd)){i.next=18;break}try{c=d.getCartProduct().productList||[],p=[],c.forEach((function(e){p.push({skus:[e]})})),d.shippingGuideProduct=p,c&&c.length&&(1===r.length&&0===a.length&&t.isSameInProduct(n,c)||d.clear())}catch(e){console.log("清空购物车失败",e)}if(1!==r.length||0!==a.length||t.isSameInProduct(n,c)){i.next=18;break}return i.prev=7,i.next=10,(0,s.addOpration)({id:n,attrs:a},t.data.skuCountMap);case 10:i.sent===s.ADD_STATUS.LIMIT?t.toast({message:"商品已达库存上限"}):s.ADD_STATUS.SUCC,i.next=18;break;case 14:i.prev=14,i.t0=i.catch(7),console.error("自动加购失败",i.t0),t.toast({message:"自动加购失败，请重试"});case 18:case"end":return i.stop()}}),o,null,[[7,14]])})))()},showMorePromotion:function(){this.__lxClickMoreActivity()},submitButtonView:function(e){var t=e.detail,i=t.couponInfo,o=t.hasCoupon,n=t.sku_id_list,a=t.spu_id_list,r=[];if(i){var s=JSON.parse(i)||{},u=s.couponId,d=s.wmCouponId;(s.sgItemCouponInfoList||[]).forEach((function(e){var t=e.sgItemCouponViewId;r.push(t)})),u&&r.push(u),d&&r.push(d)}o?this._lxSubmitButtonHasCoupnView(r.join(",")):this._lxSubmitButtonNoCouponView({sku_id_list:n,spu_id_list:a})},onSubmitBtnClick:function(e){var t=e.detail,i=t.couponInfo,o=t.hasCoupon,n=t.sku_id_list,a=t.spu_id_list,r=[];if(i){var s=JSON.parse(i)||{},u=s.couponId,d=s.wmCouponId;(s.sgItemCouponInfoList||[]).forEach((function(e){var t=e.sgItemCouponViewId;r.push(t)})),u&&r.push(u),d&&r.push(d)}o?this._lxSubmitButtonHasCouponClick(r.join(",")):this._lxSubmitButtonNoCouponClick({sku_id_list:n,spu_id_list:a})},getCoupon:function(e){var t=e.detail.coupon_id;this.__lxGetCoupon(t)},openCouponModal:function(e){var t=this;return o(i().mark((function o(){var n,a;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(n=e.currentTarget.dataset.clickfrom,a=!0,e&&String(e.detail)&&(a=e.detail),!a){i.next=6;break}return i.next=6,t.getCouponInfo();case 6:t.setData({isShowCouponModal:a}),a&&t.__lxCouponModalView(),"girdle"===n&&t._lxGridleClick(),"getcoupon"===n&&t._lxCouponTagClick();case 10:case"end":return i.stop()}}),o)})))()},showMoreDetailInfo:function(){this.setData({isShowMoreProductInfo:!this.data.isShowMoreProductInfo})},onShareAppMessage:function(){if(this.shareData){var e=this.shareData,t=e.imgUrl,i=e.title,o=e.weixin_url,n=this.pathQuery,a=n.poi_id,r=n.poi_id_str,s=n.sku_id,u=n.spu_id,d=n.page_source,c=n.agencyId,p=n.salesId,_=n.unionId;return{title:i||"美团闪购",imageUrl:t,path:o||"/package/shopping-guide/index?poi_id=".concat(a,"&poi_id_str=").concat(r||"","&spu_id=").concat(u,"&sku_id=").concat(s,"&page_source=").concat(d,"&agencyId=").concat(c,"&salesId=").concat(p,"&unionId=").concat(_)}}return{}},setCanvasShareConfig:function(e){var t=e.icon,i=e.title,o=e.weixin_url,n=e.min_price,a=e.origin_price,r=getCurrentPages(),s=r[r.length-1].route;this.setData({shareCanvasConfig:{show:!0,pic_url:t||g,pic_url_default:g,pageName:s,currentPrice:n,originPrice:a,getCanvasShareImg:"getCanvasShareImgDetail"}}),this.shareData={title:i,weixin_url:o}},setShareImgUrl:function(e){this.shareData.imgUrl=e.detail.path},onShow:function(){this._lxPv()},loginReload:function(){this.reload(!0),a.eventBus.off("user:login",this.loginReload)},reload:function(e){var t=this,i=(0,a.getStore)().getState();if(!e&&!i.user.token)return(0,a.Login)({type:1,login_entry:1,afterLoginAction:"guide-login"}),void setTimeout((function(){(0,a.getStore)().getState().user.token||t.showErrorPage()}),500);this.error(),this.setData({pageLoading:{show:!0}});var o=i.poiData;o&&o.id||this.updatePoiData(),this.getDetailData(),this.getRecomend()},getDetailData:function(){var e=this;return o(i().mark((function o(){var n,s,u,d,c,p,_,g,l,h,f,m,v,P,S,y,b,A,L,E,R;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,e.setData({pageLoading:{show:!0}}),n=e.pathQuery,s=n.poi_id,u=n.poi_id_str,d=n.spu_id,c=n.sku_id,p=n.page_source,_=n.agencyId,g=n.salesId,l=n.unionId,i.next=5,(0,a.GetWxIds)();case 5:return h=i.sent,f=h.unionId,m=h.openId,v=JSON.stringify({wm_poi_id:s,poi_id_str:u,spu_id:d,sku_id:c,page_source:p,brand_owner_id:_,extraCondition:{AGENCYID:_,SALESID:g,UNIONID:l}}),P=[(0,r.shoppingGuide)({params:v,wx_union_id:f,open_id:m})],getApp().sg_shopingGude&&(P.push(getApp().sg_shopingGude),getApp().sg_shopingGude=null),i.next=13,Promise.race(P);case 13:S=i.sent,y=S.blocks,b={},Object.keys(y).forEach((function(t){y[t]instanceof Array&&y[t].forEach((function(t){var i=M[t.s_type];if(t&&i&&"function"==typeof i)try{var o=M[t.s_type](t,e);b["".concat(t.s_type)]=o}catch(e){console.log("数据处理出错",e)}}))})),e.setData({guideModule:b,showCart:!0,pageLoading:{show:!1}}),e.data.guideModule[w]&&e._lxGridleView(),e.data.guideModule[x]&&e._lxCouponTagView(),e.data.guideModule[I]&&(A=e.data.guideModule[I],L=A.share_info,E=A.min_price,R=A.origin_price,L&&e.setCanvasShareConfig(t(t({},L),{},{min_price:E,origin_price:R}))),e.data.guideModule[I].titleBar&&wx.setNavigationBarTitle({title:e.data.guideModule[I].titleBar}),e.data.guideModule[D]&&e.__logViewBrand(),e.data.guideModule[k]&&e._lxPoiEntryView(),setTimeout((function(){e.onHideAddBtn()})),e.coverGuideProduct({product_spu_list:[t(t({},e.data.guideModule[C]),{},{id:d})]}),i.next=32;break;case 28:i.prev=28,i.t0=i.catch(0),console.log("主接口请求失败",i.t0),e.showErrorPage();case 32:return i.prev=32,e.loading(!1),e.setData({pageLoading:{show:!1}}),i.finish(32);case 36:case"end":return i.stop()}}),o,null,[[0,28,32,36]])})))()},showErrorPage:function(){var e=this;this.setData({pageLoading:{show:!1}}),this.error({message:"您的手机网络好像不太流畅哦~",img:"no-net",textOK:"重新加载",zindex:1001,ok:function(){wx.showNavigationBarLoading(),e.error({img:"no-net",message:"正在重新加载.."}),e.reload()},countDown:0})},onLocationOpen:function(){this.updatePoiData()},onCartUpdate:function(e){var t=this,i=e.detail,o=i.countMap,n=i.productList,a=i.skuCountMap;this.setData({cart:n,cartCountMap:o,skuCountMap:a}),!this.hasAutoAdd&&this.data.guideModule&&this.data.guideModule[C]&&a&&setTimeout((function(){t.autoAdd({attrs:t.data.guideModule[C].attrs,skus:t.data.guideModule[C].skus,id:t.pathQuery.sku_id})}),100)},updatePoiData:function(){var e=this;return o(i().mark((function t(){var o,n,a,s,u;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.pathQuery,n=o.poi_id,a=o.poi_id_str,s=o.spu_id,t.prev=1,t.next=4,(0,r.poiFood)({wm_poi_id:n,poi_id_str:a,product_spu_id:s});case 4:u=t.sent,e.loadedPoiData(u),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(1),console.log("导购poiFood",t.t0);case 11:case"end":return t.stop()}}),t,null,[[1,8]])})))()}};(0,a.InitPage)(l((0,d.default)(L),h((function(e){var t=e.poi,i=t.id,o=t.poi_id_str,n=t.data;return{skuMap:t.skuMap,poi_id:i,poi_id_str:o,poiData:n}}),(function(e){return{setPoiID:function(t,i){e((0,c.setid)({id:t,poi_id_str:i}))},setPoiCoupons:function(t){e((0,c.setPoiCoupons)({data:{coupons:t}}))},loadedPoiData:function(t){e((0,c.loaded)({data:t}))},searchProducts:function(t){e((0,c.searchProducts)({data:t}))},coverGuideProduct:function(t){e((0,c.coverGuideProduct)({data:t}))}}})),f,m,v,_.default));
},{isPage:true,isComponent:true,currentFile:'package/shopping-guide/index.js'});require("package/shopping-guide/index.js");