var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/bus-calendar/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/couponItem/couponItem',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/half-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/components/switch-tab/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/city/city',{"navigationBarTitleText":"选择城市","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F8F8F8","disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/coupon/coupons',{"navigationBarTitleText":"抵用券","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"couponItem":"../../components/couponItem/couponItem","switch-tab":"../../components/switch-tab/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/activity-area/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/business-tip/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/header-banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-calendar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-city/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/search-history/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-bus/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index","calendar":"../../../../components/bus-calendar/index","search-history":"../search-history/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-flight/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/components/tab-train/index',{"component":true,"usingComponents":{"business-tip":"../business-tip/index","search-calendar":"../search-calendar/index","search-city":"../search-city/index","search-history":"../search-history/index"}});__wxCodeSpace__.addComponentStaticConfig('traffic-home/pages/index/index',{"navigationBarTitleText":"机票火车票","navigationBarBackgroundColor":"#D9D9D9","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"switch-tab":"../../components/switch-tab/index","header-banner":"./components/header-banner/index","tab-train":"./components/tab-train/index","tab-flight":"./components/tab-flight/index","tab-bus":"./components/tab-bus/index","activity-area":"./components/activity-area/index"}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86 || [];
__WXML_GLOBAL__.ops_set.$gwx86=z;
__WXML_GLOBAL__.ops_init.$gwx86=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx86();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./traffic-home/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/traffic-home/');$gwx86_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_0 || [];
function gz$gwx86_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'half-modal-external-class'])
Z([[7],[3,'_calendarModalData']])
Z([3,'calendar-day'])
Z([3,'calendar-day-weekend'])
Z([3,'周日'])
Z([3,'周一'])
Z([3,'周二'])
Z([3,'周三'])
Z([3,'周四'])
Z([3,'周五'])
Z(z[3])
Z([3,'周六'])
Z([3,'calendar-body'])
Z([3,'true'])
Z([3,'height: 100%;'])
Z([1,false])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'months']])
Z(z[16])
Z([3,'calendar-body-month'])
Z([3,'calendar-body-month-title'])
Z([a,[[6],[[7],[3,'month']],[3,'text']]])
Z([3,'_index'])
Z([3,'week'])
Z([[6],[[7],[3,'month']],[3,'weeks']])
Z(z[23])
Z([3,'calendar-body-week'])
Z([3,'_index_'])
Z([3,'day'])
Z([[6],[[7],[3,'week']],[3,'days']])
Z(z[28])
Z([3,'onSelectDispatchDay'])
Z([a,[3,'calendar-body-week-li '],[[2,'?:'],[[6],[[7],[3,'day']],[3,'isDispatchDay']],[1,'calendar-dispatch-day'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'day']],[3,'isAvaliableReserveDay']],[1,'calendar-reserve-day'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'day']],[3,'disabled']],[1,'calendar-disabled'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'day']],[3,'shouldShow']],[1,''],[1,'calendar-placeholder']],[3,' '],[[2,'?:'],[[2,'||'],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'bottomTip']],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'topTip']]],[1,'calendar-tip-day'],[1,'']],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'content']],[1,'calendar-text-day'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'content']],[1,'今天']],[1,'calendar-today'],[1,'']]])
Z([[7],[3,'day']])
Z([3,'calendar-body-week-day-tip'])
Z([a,[3,'color: '],[[6],[[7],[3,'day']],[3,'topTipColor']],[3,';position: absolute; top: 0;left: 0;']])
Z([a,[3,' '],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'topTip']],[3,' ']])
Z([a,[3,'calendar-body-week-day '],[[2,'?:'],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'content']],[1,'calendar-body-week-day-font-cn'],[1,'']],z[33][3],[[2,'?:'],[[2,'>'],[[6],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'content']],[3,'length']],[1,3]],[1,'calendar-body-week-day-font-cn-long'],[1,'']],z[33][3],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'day']],[3,'isAvaliableReserveDay']],[[6],[[7],[3,'day']],[3,'isDispatchDay']]],[1,'selected-reserve-day'],[1,'']]])
Z([a,z[36][1],[[2,'&&'],[[6],[[7],[3,'day']],[3,'tips']],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'color']]]])
Z([a,z[37][1],[[2,'||'],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'content']],[[6],[[7],[3,'day']],[3,'text']]],z[37][1]])
Z([3,'calendar-body-week-day-tip-bottom'])
Z([a,z[36][1],[[6],[[7],[3,'day']],[3,'bottomTipColor']]])
Z([a,z[37][1],[[6],[[6],[[7],[3,'day']],[3,'tips']],[3,'bottomTip']],z[37][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_0=true;
var x=['./traffic-home/components/bus-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_0_1()
var oB=_mz(z,'half-modal',['containerClass',0,'modalData',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',3,e,s,gg)
var fE=_oz(z,4,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('text')
var hG=_oz(z,5,e,s,gg)
_(cF,hG)
_(xC,cF)
var oH=_n('text')
var cI=_oz(z,6,e,s,gg)
_(oH,cI)
_(xC,oH)
var oJ=_n('text')
var lK=_oz(z,7,e,s,gg)
_(oJ,lK)
_(xC,oJ)
var aL=_n('text')
var tM=_oz(z,8,e,s,gg)
_(aL,tM)
_(xC,aL)
var eN=_n('text')
var bO=_oz(z,9,e,s,gg)
_(eN,bO)
_(xC,eN)
var oP=_n('text')
_rz(z,oP,'class',10,e,s,gg)
var xQ=_oz(z,11,e,s,gg)
_(oP,xQ)
_(xC,oP)
_(oB,xC)
var oR=_n('view')
_rz(z,oR,'class',12,e,s,gg)
var fS=_mz(z,'scroll-view',['scrollY',13,'style',1,'throttle',2],[],e,s,gg)
var cT=_v()
_(fS,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_n('view')
_rz(z,aZ,'class',20,cW,oV,gg)
var t1=_n('view')
_rz(z,t1,'class',21,cW,oV,gg)
var e2=_oz(z,22,cW,oV,gg)
_(t1,e2)
_(aZ,t1)
var b3=_v()
_(aZ,b3)
var o4=function(o6,x5,f7,gg){
var h9=_n('ul')
_rz(z,h9,'class',27,o6,x5,gg)
var o0=_v()
_(h9,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_mz(z,'li',['catchtap',32,'class',1,'data-day',2],[],lCB,oBB,gg)
var bGB=_mz(z,'text',['class',35,'style',1],[],lCB,oBB,gg)
var oHB=_oz(z,37,lCB,oBB,gg)
_(bGB,oHB)
_(eFB,bGB)
var xIB=_mz(z,'text',['class',38,'style',1],[],lCB,oBB,gg)
var oJB=_oz(z,40,lCB,oBB,gg)
_(xIB,oJB)
_(eFB,xIB)
var fKB=_mz(z,'text',['class',41,'style',1],[],lCB,oBB,gg)
var cLB=_oz(z,43,lCB,oBB,gg)
_(fKB,cLB)
_(eFB,fKB)
_(aDB,eFB)
return aDB
}
o0.wxXCkey=2
_2z(z,30,cAB,o6,x5,gg,o0,'day','_index_','_index_')
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,25,o4,cW,oV,gg,b3,'week','_index','_index')
_(oX,aZ)
return oX
}
cT.wxXCkey=2
_2z(z,18,hU,e,s,gg,cT,'month','index','index')
_(oR,fS)
_(oB,oR)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/bus-calendar/index.wxml'] = [$gwx86_XC_0, './traffic-home/components/bus-calendar/index.wxml'];else __wxAppCode__['traffic-home/components/bus-calendar/index.wxml'] = $gwx86_XC_0( './traffic-home/components/bus-calendar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/components/bus-calendar/index.wxss'] = setCssToHead([".",[1],"half-modal-external-class{display:flex;height:80vh!important;margin-bottom:0!important}\n.",[1],"calendar-day{background-color:#fff;display:flex;height:",[0,84],";line-height:",[0,84],";position:absolute;top:",[0,96],";width:100%;z-index:1}\n.",[1],"calendar-day wx-text{color:#000;flex:1;font-family:PingFangSC-Regular;font-size:",[0,26],";opacity:.6}\n.",[1],"calendar-day-weekend{color:#da9900!important;opacity:1!important}\n.",[1],"calendar-body{flex:1;margin-top:",[0,96],"}\n.",[1],"calendar-body-month-title{background:#f7f7f7;color:#000;font-family:PingFangSC-Medium;font-size:",[0,30],";height:",[0,72],";line-height:",[0,72],";opacity:.84;padding-left:",[0,36],";text-align:left}\n.",[1],"calendar-body-week{color:rgba(0,0,0,.84);height:",[0,130],";margin:",[0,5]," 0}\n.",[1],"calendar-body-week-li{display:inline-block;height:",[0,130],";margin:0 ",[0,3],";overflow:hidden;position:relative;width:",[0,100],"}\n.",[1],"calendar-body-week .",[1],"calendar-body-week-li:first-child,.",[1],"calendar-body-week .",[1],"calendar-body-week-li:last-child{color:#da9900}\n.",[1],"calendar-dispatch-day{background-color:#ffd420!important;border-radius:",[0,12],"}\n.",[1],"calendar-reserve-day{color:#ffd420}\n.",[1],"calendar-disabled{opacity:.4}\n.",[1],"calendar-placeholder wx-text{visibility:hidden}\n.",[1],"calendar-tip-day .",[1],"calendar-body-week-day{position:relative}\n.",[1],"calendar-tip-day .",[1],"calendar-body-week-day-tip{color:#da9900;font-size:",[0,20],";position:absolute;top:",[0,-40],";width:100%}\n.",[1],"calendar-text-day{font-size:",[0,30],"}\n.",[1],"calendar-today{background-color:#f7f7f7;border-radius:",[0,12],"}\n.",[1],"alendar-body-week-day-tip{font-size:",[0,34],"}\n.",[1],"calendar-body-week-day{align-items:center;display:flex;font-size:",[0,34],";height:",[0,130],";justify-content:center}\n.",[1],"calendar-body-week-day-font-cn{font-size:",[0,30],"}\n.",[1],"calendar-body-week-day-font-cn-long{font-size:",[0,25],"!important}\n.",[1],"selected-reserve-day{color:#fff}\n.",[1],"calendar-body-week-day-tip{color:#da9900;font-size:",[0,20],"}\n.",[1],"calendar-body-week-day-tip-bottom{bottom:",[0,18],";color:rgba(0,0,0,.84);font-size:",[0,22],";left:0;line-height:",[0,30],"!important;position:absolute;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/components/bus-calendar/index.wxss:1:1077)",{path:"./traffic-home/components/bus-calendar/index.wxss"});
}$gwx86_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_1 || [];
function gz$gwx86_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-container'])
Z([3,'coupon-info'])
Z([3,'cp-left-box'])
Z([a,[3,'cp-price-view '],[[6],[[7],[3,'DATA_TYPE']],[[7],[3,'type']]]])
Z([[2,'!'],[[6],[[7],[3,'info']],[3,'speedUpPack']]])
Z([3,'cp-price-fu'])
Z([3,'￥'])
Z([3,'cp-price'])
Z([a,[[6],[[7],[3,'info']],[3,'value']]])
Z([[6],[[7],[3,'info']],[3,'speedUpPack']])
Z(z[5])
Z([3,'个'])
Z([3,'cp-right-box'])
Z([3,'cp-col'])
Z([a,[3,'cp-title '],z[3][2]])
Z([a,[3,' '],[[6],[[7],[3,'info']],[3,'title']],[3,' ']])
Z([3,'cp-desc'])
Z([a,z[15][1],[[6],[[7],[3,'info']],[3,'timeDesc']],z[15][1]])
Z([3,'cp-btn'])
Z([[2,'==='],[[7],[3,'type']],[1,0]])
Z([3,'toUse'])
Z([3,'btn-navigator'])
Z([3,'miniProgram'])
Z([3,' 立即使用 '])
Z([3,'cp-stamp'])
Z([3,'cp-stamp-img'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,1]],[1,'https://p0.meituan.net/travelcube/7567eb6df6f884e9f7c5858f16bd50cb6791.png'],[1,'https://p1.meituan.net/travelcube/793326827adb6abe1df39041f684cdaf6589.png']])
Z([3,'vd-line'])
Z([[6],[[7],[3,'info']],[3,'vdescription']])
Z([3,'dropVD'])
Z([3,'vd-view'])
Z([3,'vd-txt'])
Z([[2,'!'],[[7],[3,'isVDDrop']]])
Z([3,'vd-title'])
Z([a,[[6],[[7],[3,'info']],[3,'vdescription']]])
Z([[7],[3,'vdList']])
Z([a,z[15][1],[[2,'+'],[[7],[3,'index']],[1,1]],[3,'. '],[[7],[3,'item']],z[15][1]])
Z([3,'vd-arrow'])
Z([a,[3,'arrow '],[[2,'?:'],[[7],[3,'isVDDrop']],[1,''],[1,'up']]])
Z([3,'https://p1.meituan.net/travelcube/de16c68842b8cd617ead7184a4e6fe44437.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_1=true;
var x=['./traffic-home/components/couponItem/couponItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_1_1()
var oNB=_n('view')
_rz(z,oNB,'class',0,e,s,gg)
var oPB=_n('view')
_rz(z,oPB,'class',1,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',2,e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',3,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,4,e,s,gg)){tSB.wxVkey=1
var bUB=_n('text')
_rz(z,bUB,'class',5,e,s,gg)
var oVB=_oz(z,6,e,s,gg)
_(bUB,oVB)
_(tSB,bUB)
}
var xWB=_n('text')
_rz(z,xWB,'class',7,e,s,gg)
var oXB=_oz(z,8,e,s,gg)
_(xWB,oXB)
_(aRB,xWB)
var eTB=_v()
_(aRB,eTB)
if(_oz(z,9,e,s,gg)){eTB.wxVkey=1
var fYB=_n('text')
_rz(z,fYB,'class',10,e,s,gg)
var cZB=_oz(z,11,e,s,gg)
_(fYB,cZB)
_(eTB,fYB)
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(lQB,aRB)
_(oPB,lQB)
var h1B=_n('view')
_rz(z,h1B,'class',12,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',13,e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'class',14,e,s,gg)
var o4B=_oz(z,15,e,s,gg)
_(c3B,o4B)
_(o2B,c3B)
var l5B=_n('view')
_rz(z,l5B,'class',16,e,s,gg)
var a6B=_oz(z,17,e,s,gg)
_(l5B,a6B)
_(o2B,l5B)
_(h1B,o2B)
var t7B=_n('view')
_rz(z,t7B,'class',18,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,19,e,s,gg)){e8B.wxVkey=1
var b9B=_mz(z,'view',['catchtap',20,'class',1,'target',2],[],e,s,gg)
var o0B=_oz(z,23,e,s,gg)
_(b9B,o0B)
_(e8B,b9B)
}
else{e8B.wxVkey=2
var xAC=_n('view')
_rz(z,xAC,'class',24,e,s,gg)
var oBC=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(xAC,oBC)
_(e8B,xAC)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
_(h1B,t7B)
_(oPB,h1B)
_(oNB,oPB)
var fCC=_n('view')
_rz(z,fCC,'class',27,e,s,gg)
_(oNB,fCC)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,28,e,s,gg)){cOB.wxVkey=1
var cDC=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',31,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,32,e,s,gg)){oFC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',33,e,s,gg)
var oHC=_oz(z,34,e,s,gg)
_(cGC,oHC)
_(oFC,cGC)
}
else{oFC.wxVkey=2
var lIC=_v()
_(oFC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_n('text')
var oPC=_oz(z,36,eLC,tKC,gg)
_(xOC,oPC)
_(bMC,xOC)
return bMC
}
lIC.wxXCkey=2
_2z(z,35,aJC,e,s,gg,lIC,'item','index','')
}
oFC.wxXCkey=1
_(cDC,hEC)
var fQC=_n('view')
_rz(z,fQC,'class',37,e,s,gg)
var cRC=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(fQC,cRC)
_(cDC,fQC)
_(cOB,cDC)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/couponItem/couponItem.wxml'] = [$gwx86_XC_1, './traffic-home/components/couponItem/couponItem.wxml'];else __wxAppCode__['traffic-home/components/couponItem/couponItem.wxml'] = $gwx86_XC_1( './traffic-home/components/couponItem/couponItem.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/components/couponItem/couponItem.wxss'] = setCssToHead([".",[1],"coupon-container{background:#fff;border-radius:",[0,26],";margin-top:",[0,18],";width:",[0,714],"}\n.",[1],"coupon-info{display:flex;height:",[0,150],";position:relative}\n.",[1],"cp-left-box{align-items:center;display:flex;height:100%;justify-content:center;margin-left:",[0,28],";margin-right:",[0,10],";width:",[0,150],"}\n.",[1],"cp-price-view{color:rgba(0,0,0,.42);overflow:hidden}\n.",[1],"cp-price-view.",[1],"availableList{color:#e4610b}\n.",[1],"cp-price-fu{font-size:",[0,30],";line-height:",[0,42],";text-align:center}\n.",[1],"cp-price{font-size:",[0,54],";font-weight:700;line-height:",[0,60],";margin-left:",[0,1],";margin-right:",[0,1],";text-align:center}\n.",[1],"cp-right-box{display:flex;flex:1;position:relative}\n.",[1],"cp-col{display:flex;flex-direction:column}\n.",[1],"cp-title{color:rgba(0,0,0,.42);font-family:PingFang SC;font-size:",[0,28],";font-weight:700;margin-top:",[0,35],";max-width:",[0,370],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"cp-title.",[1],"availableList{color:rgba(0,0,0,.84)}\n.",[1],"cp-desc{color:rgba(0,0,0,.42);font-family:PingFang SC;font-size:",[0,22],";font-weight:400;line-height:",[0,30],";margin-bottom:",[0,30],";margin-top:",[0,10],";text-align:left}\n.",[1],"cp-btn{align-items:center;bottom:0;display:flex;position:absolute;right:0;top:0}\n.",[1],"btn-navigator{background-color:#ffd100;border-radius:",[0,30],";color:#000;font-family:PingFang SC;font-size:",[0,22],";font-weight:700;line-height:",[0,42],";margin-right:",[0,30],";padding-left:",[0,18],";padding-right:",[0,18],";text-align:center}\n.",[1],"cp-stamp{position:absolute;right:",[0,30],";top:",[0,10],"}\n.",[1],"cp-stamp-img{height:",[0,120],";width:",[0,120],"}\n.",[1],"vd-view{display:flex;font-size:",[0,22],";padding:",[0,14]," ",[0,30],";position:relative}\n.",[1],"vd-line{background:rgba(0,0,0,.09);height:",[0,2],";margin-left:",[0,30],";width:",[0,645],"}\n.",[1],"vd-txt{color:rgba(0,0,0,.42);display:flex;flex-direction:column;font-family:PingFang SC;font-size:",[0,22],";font-weight:400;line-height:",[0,33],";width:90%}\n.",[1],"vd-title{max-height:",[0,33],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"vd-arrow{position:relative;width:10%}\n.",[1],"arrow{height:",[0,24],";position:absolute;right:",[0,10],";top:",[0,5],";transform:rotate(180deg);width:",[0,24],"}\n.",[1],"arrow,.",[1],"arrow.",[1],"up{transition:transform .3s}\n.",[1],"arrow.",[1],"up{transform:rotate(0deg)}\n",],undefined,{path:"./traffic-home/components/couponItem/couponItem.wxss"});
}$gwx86_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_2 || [];
function gz$gwx86_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchtouchmove'])
Z([3,'half-modal'])
Z([3,'hideModalHandler'])
Z([3,'half-modal-mask'])
Z([[2,'!'],[[7],[3,'isShow']]])
Z([a,[3,'half-modal-view '],[[2,'?:'],[[7],[3,'isShow']],[1,''],[1,'half-modal-view-animation']]])
Z([3,'half-modal-view-title'])
Z([a,[3,' '],[[2,'||'],[[6],[[7],[3,'modalData']],[3,'modalTitle']],[1,'美团汽车票温馨提示']],[3,' ']])
Z([[6],[[7],[3,'modalData']],[3,'showCloseBtn']])
Z(z[2])
Z([3,'half-modal-view-close'])
Z([3,'https://p0.meituan.net/travelcube/38d3f9637ec07438cd65d4de4c4323961719.png'])
Z([a,[3,'half-modal-view-container container-class '],[[2,'?:'],[[7],[3,'isIPX']],[1,'feed-bottom-view-IPX'],[1,'feed-bottom-view']],[3,' '],[[2,'?:'],[[6],[[7],[3,'modalData']],[3,'modalContent']],[1,'half-modal-view-container-confirm'],[1,'']]])
Z([a,[[6],[[7],[3,'modalData']],[3,'modalContent']]])
Z([a,[3,'half-modal-view-button-list '],z[12][2]])
Z([[6],[[7],[3,'modalData']],[3,'leftBtnText']])
Z([3,'leftBtnHandler'])
Z([3,'half-modal-view-button half-modal-view-button-left'])
Z([a,[[6],[[7],[3,'modalData']],[3,'leftBtnText']]])
Z([[6],[[7],[3,'modalData']],[3,'rightBtnText']])
Z([3,'rightBtnHandler'])
Z([3,'half-modal-view-button half-modal-view-button-right'])
Z([a,[[6],[[7],[3,'modalData']],[3,'rightBtnText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_2=true;
var x=['./traffic-home/components/half-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_2_1()
var oTC=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var cUC=_mz(z,'view',['catchtap',2,'class',1,'hidden',2],[],e,s,gg)
_(oTC,cUC)
var oVC=_n('view')
_rz(z,oVC,'class',5,e,s,gg)
var lWC=_n('view')
_rz(z,lWC,'class',6,e,s,gg)
var tYC=_oz(z,7,e,s,gg)
_(lWC,tYC)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,8,e,s,gg)){aXC.wxVkey=1
var eZC=_mz(z,'image',['catchtap',9,'class',1,'src',2],[],e,s,gg)
_(aXC,eZC)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
_(oVC,lWC)
var b1C=_n('view')
_rz(z,b1C,'class',12,e,s,gg)
var o2C=_n('slot')
_(b1C,o2C)
var x3C=_oz(z,13,e,s,gg)
_(b1C,x3C)
_(oVC,b1C)
var o4C=_n('view')
_rz(z,o4C,'class',14,e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,15,e,s,gg)){f5C.wxVkey=1
var h7C=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var o8C=_oz(z,18,e,s,gg)
_(h7C,o8C)
_(f5C,h7C)
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,19,e,s,gg)){c6C.wxVkey=1
var c9C=_mz(z,'view',['catchtap',20,'class',1],[],e,s,gg)
var o0C=_oz(z,22,e,s,gg)
_(c9C,o0C)
_(c6C,c9C)
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(oVC,o4C)
_(oTC,oVC)
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/half-modal/index.wxml'] = [$gwx86_XC_2, './traffic-home/components/half-modal/index.wxml'];else __wxAppCode__['traffic-home/components/half-modal/index.wxml'] = $gwx86_XC_2( './traffic-home/components/half-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/components/half-modal/index.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button::after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\nwx-ul{display:block}\n.",[1],"border::after{border:",[0,2]," solid #fff;box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"navi-bar-view{height:64px}\n.",[1],"navi-bar-view-IPX{height:88px}\n.",[1],"feed-bottom-view-IPX{padding-bottom:34px}\n.",[1],"feed-bottom-view{padding-bottom:18px}\n.",[1],"half-modal-mask{background:#000;height:100%;left:0;opacity:.6;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"half-modal-view{background:#fff;border-top-left-radius:",[0,42],";border-top-right-radius:",[0,42],";bottom:0;box-sizing:border-box;font-family:PingFangSC-Regular;left:0;position:fixed;transition:all .25s ease-in-out;width:100%;z-index:105}\n.",[1],"half-modal-view-animation{transform:translate(0,100%)}\n.",[1],"half-modal-view-title{color:rgba(0,0,0,.84);font-family:PingFangSC-Medium;font-size:",[0,34],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"half-modal-view-button-list{background-color:#fff;bottom:0;display:flex;flex-direction:row;position:absolute;width:100%}\n.",[1],"half-modal-view-button{border-radius:",[0,100],";color:rgba(0,0,0,.84);flex:1;font-family:PingFangSC-Medium;font-size:",[0,30],";height:",[0,90],";line-height:",[0,90],";margin:",[0,36],";text-align:center}\n.",[1],"half-modal-view-button-list .",[1],"half-modal-view-button:not(:first-child){margin-left:0}\n.",[1],"half-modal-view-button-left{background:rgba(0,0,0,.06)}\n.",[1],"half-modal-view-button-right{background:#ffd420}\n.",[1],"half-modal-view-container{-webkit-overflow-scrolling:touch;color:rgba(0,0,0,.84);font-family:PingFangSC-Regular;font-size:",[0,34],";line-height:",[0,48],";margin-bottom:",[0,162],";max-height:69vh;overflow:hidden;overflow-y:scroll;text-align:center}\n.",[1],"half-modal-view-container-confirm{margin-bottom:",[0,204],";margin-top:",[0,24],"}\n.",[1],"half-modal-view-container::-webkit-scrollbar{display:none}\n.",[1],"half-modal-view-close{height:",[0,52],";padding:",[0,22],";position:absolute;right:0;top:0;width:",[0,52],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/components/half-modal/index.wxss:1:157)",{path:"./traffic-home/components/half-modal/index.wxss"});
}$gwx86_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_3 || [];
function gz$gwx86_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'bottom-tab '],[[2,'?:'],[[7],[3,'isIPhoneX']],[1,'iphonex'],[1,'']]])
Z([[7],[3,'bottomIcons']])
Z([3,'index'])
Z([3,'jumpTab'])
Z([3,'tab-container'])
Z([[7],[3,'item']])
Z([3,'tab-icon'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[[6],[[7],[3,'item']],[3,'iconChooseImageUrl']],[[6],[[7],[3,'item']],[3,'iconImageUrl']]])
Z([a,[3,'tab-text '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'iconId']],[[7],[3,'currentId']]],[1,'current'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'iconName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_3=true;
var x=['./traffic-home/components/switch-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_3_1()
var aBD=_n('view')
_rz(z,aBD,'class',0,e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_mz(z,'view',['bind:tap',3,'class',1,'data-info',2],[],oFD,bED,gg)
var cJD=_mz(z,'image',['class',6,'src',1],[],oFD,bED,gg)
_(fID,cJD)
var hKD=_n('text')
_rz(z,hKD,'class',8,oFD,bED,gg)
var oLD=_oz(z,9,oFD,bED,gg)
_(hKD,oLD)
_(fID,hKD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=4
_2z(z,1,eDD,e,s,gg,tCD,'item','index','index')
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = [$gwx86_XC_3, './traffic-home/components/switch-tab/index.wxml'];else __wxAppCode__['traffic-home/components/switch-tab/index.wxml'] = $gwx86_XC_3( './traffic-home/components/switch-tab/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/components/switch-tab/index.wxss'] = setCssToHead([".",[1],"bottom-tab{background-color:#fff;border:1px solid rgba(0,0,0,.09);bottom:0;display:flex;height:",[0,112],";position:fixed;width:100%;z-index:99}\n.",[1],"bottom-tab.",[1],"iphonex{height:",[0,146],";padding-bottom:",[0,34],"}\n.",[1],"tab-container{align-items:center;display:flex;flex:1;flex-direction:column;justify-content:center}\n.",[1],"tab-icon{height:",[0,48],";width:",[0,48],"}\n.",[1],"tab-text{color:rgba(0,0,0,.42);font-family:PingFang SC;font-size:",[0,22],";font-weight:700}\n.",[1],"tab-text.",[1],"current{color:rgba(0,0,0,.84)}\n",],undefined,{path:"./traffic-home/components/switch-tab/index.wxss"});
}$gwx86_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_4 || [];
function gz$gwx86_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'needSuggests']])
Z([3,'header'])
Z([3,'search flex'])
Z([3,'search-icon'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/9162a153e9a801a6929a2f22788660c4399.png'])
Z([3,'handleInputfocus'])
Z([3,'search'])
Z([3,'flex-item search-ipt'])
Z([3,'done'])
Z([[6],[[7],[3,'options']],[3,'placeholder']])
Z([3,'searchInputHolderStyle'])
Z([3,'text'])
Z([[7],[3,'inputValue']])
Z(z[13])
Z([3,'clear'])
Z([3,'close-icon'])
Z(z[4])
Z([3,'https://p1.meituan.net/travelcube/df697c40dfe218771c4ff50cd5a8ddec508.png'])
Z([[2,'&&'],[[7],[3,'showSuggests']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'flight']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'flight_country']]]])
Z([3,'page suggests'])
Z([3,'city'])
Z([3,'city-body'])
Z([3,'list'])
Z([3,'it'])
Z([[7],[3,'resultcontent']])
Z([3,'index'])
Z([3,'pickSuggest'])
Z([3,'flight-list-content'])
Z([[7],[3,'index']])
Z(z[21])
Z([[7],[3,'it']])
Z([3,'i'])
Z([[6],[[7],[3,'city']],[3,'cls']])
Z([a,[[6],[[7],[3,'city']],[3,'str']]])
Z([[2,'!'],[[6],[[7],[3,'resultcontent']],[3,'length']]])
Z([3,'unfound'])
Z([3,'抱歉，未找到相关结果，可尝试修改后重试'])
Z([[2,'&&'],[[7],[3,'showSuggests']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']]])
Z(z[20])
Z(z[21])
Z(z[22])
Z([3,'true'])
Z(z[23])
Z(z[25])
Z(z[26])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'tag']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]]],[1,'padding-list-content'],[1,'list-content']])
Z(z[27])
Z([3,'result-item'])
Z([[7],[3,'item']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'style']],[3,'fontColor']])
Z([3,'tag'])
Z([a,[3,'background-color: '],z[50]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'text']]])
Z(z[21])
Z([[6],[[7],[3,'item']],[3,'display']])
Z(z[32])
Z([[2,'?:'],[[6],[[7],[3,'city']],[3,'highlight']],[1,'highlight display'],[1,'display']])
Z([3,'nbsp'])
Z([a,[[6],[[7],[3,'city']],[3,'text']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'childList']],[3,'length']],[1,0]])
Z([3,'result-child-list'])
Z([3,'idx'])
Z([3,'childListItem'])
Z([[6],[[7],[3,'item']],[3,'childList']])
Z(z[62])
Z(z[27])
Z([3,'child-list-item'])
Z([[7],[3,'childListItem']])
Z([3,'icon-zhuanzhe'])
Z([3,'https://p0.meituan.net/travelcube/97cde4615e159afc97e9e3cfea197840281.png'])
Z([[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]])
Z([a,[[6],[[6],[[6],[[7],[3,'childListItem']],[3,'display']],[1,0]],[3,'text']]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([a,[3,'page city '],[[2,'?:'],[[7],[3,'needSuggests']],[1,'needSuggests'],[1,'']]])
Z(z[22])
Z(z[42])
Z([3,'100%'])
Z([3,'400'])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z(z[42])
Z([[6],[[7],[3,'recentList']],[3,'length']])
Z([3,'city-hot'])
Z([3,'sect-title'])
Z([3,'当前 / 历史'])
Z([3,'city-hot-content'])
Z(z[21])
Z([[7],[3,'recentList']])
Z([3,'id'])
Z([3,'pickCity'])
Z([3,'city-hot-item'])
Z([[6],[[7],[3,'city']],[3,'code']])
Z([[6],[[7],[3,'city']],[3,'id']])
Z([[6],[[7],[3,'city']],[3,'keyword']])
Z([[6],[[7],[3,'city']],[3,'name']])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'history']])
Z([[6],[[7],[3,'city']],[3,'isLocal']])
Z([3,'local-icon'])
Z([3,'scallToFill'])
Z([3,'https://p0.meituan.net/travelcube/6f7ab9f95400406ed07bdacbeaccbb7f391.png'])
Z([a,[3,' '],[[6],[[7],[3,'city']],[3,'name']],[3,' ']])
Z([[6],[[7],[3,'historyList']],[3,'length']])
Z(z[85])
Z(z[86])
Z([3,'历史查询'])
Z(z[88])
Z([3,'_index'])
Z([3,'route'])
Z([[7],[3,'historyList']])
Z(z[109])
Z([3,'pickRoute'])
Z([3,'city-hot-item city-route'])
Z([[7],[3,'route']])
Z([a,z[103][1],[[6],[[6],[[7],[3,'route']],[3,'from']],[3,'name']],[3,'-'],[[6],[[6],[[7],[3,'route']],[3,'to']],[3,'name']],z[103][1]])
Z(z[85])
Z(z[86])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'flight_country']],[1,'热门国家'],[1,'热门城市']]])
Z(z[88])
Z(z[21])
Z([[7],[3,'hotList']])
Z(z[91])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[97])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'hot']])
Z([a,z[103][1],z[103][2],z[103][1]])
Z([3,'cityGroup'])
Z([[7],[3,'cityList']])
Z([3,'group'])
Z([[6],[[7],[3,'cityGroup']],[3,'group']])
Z([3,'list-title'])
Z([a,z[103][1],[[6],[[7],[3,'cityGroup']],[3,'group']],z[103][1]])
Z(z[21])
Z([[6],[[7],[3,'cityGroup']],[3,'values']])
Z(z[91])
Z(z[92])
Z([3,'list-content'])
Z(z[94])
Z(z[95])
Z(z[97])
Z([[6],[[7],[3,'cityTypeEnum']],[3,'other']])
Z([a,z[103][1],z[103][2],z[103][1]])
Z([3,'side-bar'])
Z([3,'side-bar-inner'])
Z([3,'letter'])
Z([[7],[3,'cityKeys']])
Z([3,'this'])
Z([3,'scrollToMe'])
Z(z[149])
Z([[7],[3,'letter']])
Z([a,z[103][1],[[7],[3,'letter']],z[103][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_4=true;
var x=['./traffic-home/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_4_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',1,e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',2,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',3,e,s,gg)
var xUD=_mz(z,'image',['mode',4,'src',1],[],e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
var oVD=_mz(z,'input',['bindfocus',6,'bindinput',1,'class',2,'confirmType',3,'placeholder',4,'placeholderStyle',5,'type',6,'value',7],[],e,s,gg)
_(eRD,oVD)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,14,e,s,gg)){bSD.wxVkey=1
var fWD=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var cXD=_mz(z,'image',['mode',17,'src',1],[],e,s,gg)
_(fWD,cXD)
_(bSD,fWD)
}
bSD.wxXCkey=1
bSD.wxXCkey=3
_(tQD,eRD)
_(oND,tQD)
}
var lOD=_v()
_(r,lOD)
if(_oz(z,19,e,s,gg)){lOD.wxVkey=1
var hYD=_n('view')
_rz(z,hYD,'class',20,e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',21,e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',22,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',23,e,s,gg)
var a4D=_v()
_(l3D,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_mz(z,'view',['catchtap',27,'class',1,'data-idx',2],[],b7D,e6D,gg)
var fAE=_v()
_(o0D,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_n('text')
_rz(z,lGE,'class',33,oDE,hCE,gg)
var aHE=_oz(z,34,oDE,hCE,gg)
_(lGE,aHE)
_(cEE,lGE)
return cEE
}
fAE.wxXCkey=2
_2z(z,31,cBE,b7D,e6D,gg,fAE,'city','index','i')
_(o8D,o0D)
return o8D
}
a4D.wxXCkey=2
_2z(z,25,t5D,e,s,gg,a4D,'it','index','index')
_(o2D,l3D)
_(c1D,o2D)
_(hYD,c1D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,35,e,s,gg)){oZD.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',36,e,s,gg)
var eJE=_oz(z,37,e,s,gg)
_(tIE,eJE)
_(oZD,tIE)
}
oZD.wxXCkey=1
_(lOD,hYD)
}
var aPD=_v()
_(r,aPD)
if(_oz(z,38,e,s,gg)){aPD.wxVkey=1
var bKE=_n('view')
_rz(z,bKE,'class',39,e,s,gg)
var xME=_n('view')
_rz(z,xME,'class',40,e,s,gg)
var oNE=_mz(z,'scroll-view',['class',41,'scrollY',1],[],e,s,gg)
var fOE=_n('view')
_rz(z,fOE,'class',43,e,s,gg)
var cPE=_v()
_(fOE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_n('view')
_rz(z,aVE,'class',46,cSE,oRE,gg)
var eXE=_mz(z,'view',['catchtap',47,'class',1,'data-city',2],[],cSE,oRE,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,50,cSE,oRE,gg)){bYE.wxVkey=1
var oZE=_mz(z,'view',['class',51,'style',1],[],cSE,oRE,gg)
var x1E=_oz(z,53,cSE,oRE,gg)
_(oZE,x1E)
_(bYE,oZE)
}
var o2E=_v()
_(eXE,o2E)
var f3E=function(h5E,c4E,o6E,gg){
var o8E=_mz(z,'text',['class',57,'space',1],[],h5E,c4E,gg)
var l9E=_oz(z,59,h5E,c4E,gg)
_(o8E,l9E)
_(o6E,o8E)
return o6E
}
o2E.wxXCkey=2
_2z(z,55,f3E,cSE,oRE,gg,o2E,'city','index','i')
bYE.wxXCkey=1
_(aVE,eXE)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,60,cSE,oRE,gg)){tWE.wxVkey=1
var a0E=_n('view')
_rz(z,a0E,'class',61,cSE,oRE,gg)
var tAF=_v()
_(a0E,tAF)
var eBF=function(oDF,bCF,xEF,gg){
var fGF=_mz(z,'view',['catchtap',66,'class',1,'data-city',2],[],oDF,bCF,gg)
var hIF=_mz(z,'image',['class',69,'src',1],[],oDF,bCF,gg)
_(fGF,hIF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,71,oDF,bCF,gg)){cHF.wxVkey=1
var oJF=_n('text')
var cKF=_oz(z,72,oDF,bCF,gg)
_(oJF,cKF)
_(cHF,oJF)
}
cHF.wxXCkey=1
_(xEF,fGF)
return xEF
}
tAF.wxXCkey=4
_2z(z,64,eBF,cSE,oRE,gg,tAF,'childListItem','idx','idx')
_(tWE,a0E)
}
tWE.wxXCkey=1
tWE.wxXCkey=3
_(oTE,aVE)
return oTE
}
cPE.wxXCkey=4
_2z(z,44,hQE,e,s,gg,cPE,'item','index','index')
_(oNE,fOE)
_(xME,oNE)
_(bKE,xME)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,73,e,s,gg)){oLE.wxVkey=1
var oLF=_n('view')
_rz(z,oLF,'class',74,e,s,gg)
var lMF=_oz(z,75,e,s,gg)
_(oLF,lMF)
_(oLE,oLF)
}
oLE.wxXCkey=1
_(aPD,bKE)
}
var aNF=_n('view')
_rz(z,aNF,'class',76,e,s,gg)
var tOF=_mz(z,'scroll-view',['class',77,'enableBackToTop',1,'height',2,'lowerThreshold',3,'scrollIntoView',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,84,e,s,gg)){ePF.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',85,e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',86,e,s,gg)
var oTF=_oz(z,87,e,s,gg)
_(xSF,oTF)
_(oRF,xSF)
var fUF=_n('view')
_rz(z,fUF,'class',88,e,s,gg)
var cVF=_v()
_(fUF,cVF)
var hWF=function(cYF,oXF,oZF,gg){
var a2F=_mz(z,'view',['catchtap',92,'class',1,'data-code',2,'data-id',3,'data-keyword',4,'data-name',5,'data-type',6],[],cYF,oXF,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,99,cYF,oXF,gg)){t3F.wxVkey=1
var e4F=_mz(z,'image',['class',100,'model',1,'src',2],[],cYF,oXF,gg)
_(t3F,e4F)
}
var b5F=_oz(z,103,cYF,oXF,gg)
_(a2F,b5F)
t3F.wxXCkey=1
t3F.wxXCkey=3
_(oZF,a2F)
return oZF
}
cVF.wxXCkey=4
_2z(z,90,hWF,e,s,gg,cVF,'city','index','id')
_(oRF,fUF)
_(ePF,oRF)
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,104,e,s,gg)){bQF.wxVkey=1
var o6F=_n('view')
_rz(z,o6F,'class',105,e,s,gg)
var x7F=_n('view')
_rz(z,x7F,'class',106,e,s,gg)
var o8F=_oz(z,107,e,s,gg)
_(x7F,o8F)
_(o6F,x7F)
var f9F=_n('view')
_rz(z,f9F,'class',108,e,s,gg)
var c0F=_v()
_(f9F,c0F)
var hAG=function(cCG,oBG,oDG,gg){
var aFG=_mz(z,'view',['catchtap',113,'class',1,'data-route',2],[],cCG,oBG,gg)
var tGG=_oz(z,116,cCG,oBG,gg)
_(aFG,tGG)
_(oDG,aFG)
return oDG
}
c0F.wxXCkey=2
_2z(z,111,hAG,e,s,gg,c0F,'route','_index','_index')
_(o6F,f9F)
_(bQF,o6F)
}
var eHG=_n('view')
_rz(z,eHG,'class',117,e,s,gg)
var bIG=_n('view')
_rz(z,bIG,'class',118,e,s,gg)
var oJG=_oz(z,119,e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
var xKG=_n('view')
_rz(z,xKG,'class',120,e,s,gg)
var oLG=_v()
_(xKG,oLG)
var fMG=function(hOG,cNG,oPG,gg){
var oRG=_mz(z,'view',['catchtap',124,'class',1,'data-code',2,'data-id',3,'data-name',4,'data-type',5],[],hOG,cNG,gg)
var lSG=_oz(z,130,hOG,cNG,gg)
_(oRG,lSG)
_(oPG,oRG)
return oPG
}
oLG.wxXCkey=2
_2z(z,122,fMG,e,s,gg,oLG,'city','index','id')
_(eHG,xKG)
_(tOF,eHG)
var aTG=_v()
_(tOF,aTG)
var tUG=function(bWG,eVG,oXG,gg){
var oZG=_n('view')
_rz(z,oZG,'id',134,bWG,eVG,gg)
var f1G=_n('view')
_rz(z,f1G,'class',135,bWG,eVG,gg)
var c2G=_oz(z,136,bWG,eVG,gg)
_(f1G,c2G)
_(oZG,f1G)
var h3G=_v()
_(oZG,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_mz(z,'view',['catchtap',140,'class',1,'data-code',2,'data-id',3,'data-name',4,'data-type',5],[],o6G,c5G,gg)
var e0G=_oz(z,146,o6G,c5G,gg)
_(t9G,e0G)
_(l7G,t9G)
return l7G
}
h3G.wxXCkey=2
_2z(z,138,o4G,bWG,eVG,gg,h3G,'city','index','id')
_(oXG,oZG)
return oXG
}
aTG.wxXCkey=2
_2z(z,132,tUG,e,s,gg,aTG,'cityGroup','index','group')
ePF.wxXCkey=1
ePF.wxXCkey=3
bQF.wxXCkey=1
_(aNF,tOF)
var bAH=_n('view')
_rz(z,bAH,'class',147,e,s,gg)
var oBH=_n('view')
_rz(z,oBH,'class',148,e,s,gg)
var xCH=_v()
_(oBH,xCH)
var oDH=function(cFH,fEH,hGH,gg){
var cIH=_mz(z,'view',['catchtap',152,'class',1,'data-group',2],[],cFH,fEH,gg)
var oJH=_oz(z,155,cFH,fEH,gg)
_(cIH,oJH)
_(hGH,cIH)
return hGH
}
xCH.wxXCkey=2
_2z(z,150,oDH,e,s,gg,xCH,'letter','index','this')
_(bAH,oBH)
_(aNF,bAH)
_(r,aNF)
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
aPD.wxXCkey=1
aPD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/city/city.wxml'] = [$gwx86_XC_4, './traffic-home/pages/city/city.wxml'];else __wxAppCode__['traffic-home/pages/city/city.wxml'] = $gwx86_XC_4( './traffic-home/pages/city/city.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/city/city.wxss'] = setCssToHead([".",[1],"flex{align-items:center;-webkit-align-items:center;display:flex;display:-webkit-flex;flex-direction:row;-webkit-flex-direction:row;justify-content:space-between;-webkit-justify-content:space-between}\n.",[1],"flex .",[1],"flex-item{flex:1;-webkit-flex:1;overflow:hidden}\n.",[1],"flex-start{align-items:flex-start;-webkit-align-items:flex-start}\n.",[1],"clear:after{clear:both;content:\x22\x22;display:block;height:0;overflow:hideen}\n.",[1],"elipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%}\n.",[1],"arrow{font-size:0;height:",[0,12],";position:relative;width:",[0,12],"}\n.",[1],"arrow,.",[1],"arrow:after{display:inline-block}\n.",[1],"arrow:after{border-bottom:",[0,2]," solid;border-left:",[0,2]," solid;content:\x22\x22;height:100%;left:0;position:absolute;top:0;transform:translateX(25%) rotate(45deg);width:100%}\n.",[1],"arrow-up{transform:rotateZ(90deg)}\n.",[1],"arrow-right{transform:rotateZ(180deg)}\n.",[1],"arrow-down{transform:rotateZ(270deg)}\n.",[1],"loadmore{color:#999;font-size:",[0,26],";padding:",[0,20],";text-align:center}\n.",[1],"loadmore .",[1],"loading-dot{animation-duration:1.4s;animation-fill-mode:both;animation-iteration-count:infinite;animation-name:blink;padding-left:",[0,6],"}\n.",[1],"loadmore .",[1],"loading-dot:nth-child(2){animation-delay:.2s}\n.",[1],"loadmore .",[1],"loading-dot:nth-child(3){animation-delay:.4s}\n@keyframes blink{0%{opacity:.2}\n20%{opacity:1}\n100%{opacity:.2}\n}body{background-color:#f4f4f4;box-sizing:border-box;height:100%}\n.",[1],"page{bottom:0;left:0;position:absolute;top:0;width:100%}\n.",[1],"page.",[1],"needSuggests{top:",[0,85],"}\n.",[1],"header{background:#fff;box-sizing:border-box;font-size:",[0,20],";padding:",[0,15]," ",[0,30],";position:relative;z-index:3}\n.",[1],"header .",[1],"search{background:#f4f4f4;border-radius:",[0,4],";border-radius:",[0,30],";box-sizing:border-box;color:#000;font-size:",[0,28],";height:",[0,60],";padding:0 ",[0,10],"}\n.",[1],"header .",[1],"search .",[1],"search-icon{background-size:cover;display:inline-block;height:",[0,26],";margin:0 ",[0,10]," 0 ",[0,5],";padding-bottom:",[0,4],";width:",[0,26],"}\n.",[1],"header .",[1],"search .",[1],"search-icon .",[1],"search-ipt{color:#000}\n.",[1],"header .",[1],"search .",[1],"search-icon .",[1],"search-ipt-holder{color:#b2b2b2}\n.",[1],"header .",[1],"search .",[1],"close-icon{display:flex;height:",[0,26],";margin:0 ",[0,10]," 0 ",[0,5],";width:",[0,26],"}\n.",[1],"header .",[1],"search wx-image{height:100%;overflow:hidden;width:100%}\n.",[1],"header .",[1],"searchbtn{border:",[0,1]," solid #ddd8ce;border-radius:",[0,6],";box-sizing:border-box;color:#666;font-size:",[0,26],";height:",[0,56],";line-height:",[0,56],";margin-left:",[0,20],";padding:0 ",[0,10],";position:absolute;right:",[0,20],";text-align:center;top:",[0,14],";width:",[0,100],"}\n.",[1],"header .",[1],"searchbtn:active{background:#06c1ae;border-color:#06c1ae;color:#fff}\n::-webkit-scrollbar{display:none}\n.",[1],"list-title,.",[1],"sect-title{color:#888;font-size:",[0,24],";line-height:",[0,34],";margin:",[0,20]," ",[0,30]," ",[0,15],"}\n.",[1],"city-content{border-bottom:",[0,1]," solid #e6e6e6;box-sizing:border-box;font-size:",[0,30],";height:",[0,90],";line-height:",[0,70],";padding:",[0,10]," ",[0,20]," ",[0,10]," ",[0,30],";position:relative}\n.",[1],"city-active,.",[1],"city-content:active{background-color:#f5f5f5}\n.",[1],"city{color:#333;height:calc(100% - ",[0,90],");max-height:100%;overflow:hidden;position:fixed;width:100%;z-index:1}\n.",[1],"city wx-scroll-view{height:100%}\n.",[1],"city-body #Z{padding-bottom:",[0,90],"}\n.",[1],"city .",[1],"city-body,.",[1],"city .",[1],"city-search-result{height:100%;overflow-y:scroll;position:relative;width:100%}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-content{margin-bottom:",[0,-10],"}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-content .",[1],"local-icon{display:inline-block;height:",[0,28],";vertical-align:",[0,-2],";width:",[0,28],"}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item{background-color:#fff;border:",[0,1]," solid #e6e6e6;border-radius:",[0,4],";box-sizing:border-box;display:inline-block;font-size:",[0,28],";height:",[0,70],";line-height:",[0,70],";margin:0 0 ",[0,8]," 3%;padding:0;text-align:center;width:27%}\n.",[1],"city .",[1],"city-hot .",[1],"city-route{width:42%}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item:active{background-color:#f5f5f5}\n.",[1],"city .",[1],"city-hot .",[1],"city-hot-item:before{border-radius:",[0,10],"}\n.",[1],"city .",[1],"list-title + .",[1],"list-content{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content{background:#fff;border-bottom:",[0,1]," solid #e6e6e6;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,20],"}\n.",[1],"suggests .",[1],"city .",[1],"flight-list-content,.",[1],"suggests .",[1],"city .",[1],"list-content{background:#fff;border-bottom:none;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,20],"}\n.",[1],"suggests .",[1],"flight-list-content:not(:first-child){border-top:",[0,1]," solid #e6e6e6}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content{background:#fff;border-bottom:none;font-size:",[0,32],";line-height:",[0,90],";min-height:",[0,90],";padding-left:",[0,124],"}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content .",[1],"result-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"suggests .",[1],"city .",[1],"padding-list-content .",[1],"result-item:active{background-color:#f5f5f5}\n.",[1],"result-item + .",[1],"result-child-list{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-item{align-items:center;display:flex;justify-content:flex-start}\n.",[1],"city .",[1],"list-content:not(:first-child) .",[1],"result-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-item .",[1],"tag{align-items:center;border-radius:",[0,200],";color:#fff;display:flex;flex:0 0 ",[0,84],";font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,34],";justify-content:center;letter-spacing:0;margin-right:",[0,20],"}\n.",[1],"icon-zhuanzhe{color:#a0abba;font-size:",[0,12],";left:",[0,-40],";opacity:.5;position:absolute}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list{padding-left:",[0,104],"}\n.",[1],"city .",[1],"list-content .",[1],"child-list-item{align-items:center;display:flex;flex-direction:row;position:relative}\n.",[1],"city .",[1],"list-content .",[1],"child-list-item:active,.",[1],"city .",[1],"list-content .",[1],"result-item:active{background-color:#f5f5f5}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list .",[1],"child-list-item{border-top:",[0,1]," solid #e6e6e6}\n.",[1],"city .",[1],"list-content .",[1],"result-child-list .",[1],"child-list-item:first-child{border-top:none}\n.",[1],"highlight{color:#3296fa}\n.",[1],"city.",[1],"needSuggests .",[1],"list-content:active,.",[1],"city.",[1],"needSuggests .",[1],"padding-list-content:active{background-color:#f5f5f5}\n.",[1],"unfound{background:#fff;color:#333;font-size:",[0,28],";height:",[0,90],";line-height:",[0,90],";padding:0 ",[0,20],";text-align:center;top:",[0,85],";width:100%;z-index:1}\n.",[1],"side-bar,.",[1],"unfound{overflow:hidden;position:fixed}\n.",[1],"side-bar{box-sizing:border-box;font-size:0;max-height:85%;padding:",[0,18],";right:0;text-align:right;top:15%;width:",[0,74],";z-index:100}\n.",[1],"side-bar .",[1],"side-bar-inner{box-sizing:border-box;display:block;max-height:100%;width:100%}\n.",[1],"side-bar .",[1],"side-bar-inner .",[1],"letter{color:#f24e4c;display:block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";text-align:center;width:100%}\n.",[1],"side-bar .",[1],"side-bar-inner .",[1],"letter:active{background:#f5f5f5}\n.",[1],"suggests{background:#fff;top:",[0,90],";z-index:2}\n.",[1],"list{border-bottom:",[0,1]," solid #e6e6e6}\n.",[1],"icon-zhuanzhe{height:",[0,24],";width:",[0,24],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/pages/city/city.wxss:1:2888)",{path:"./traffic-home/pages/city/city.wxss"});
}$gwx86_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_5 || [];
function gz$gwx86_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupons-container'])
Z([3,'coupons-header'])
Z([a,[3,'height: '],[[7],[3,'titleBarHeight']],[3,'px; padding-top: '],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'navigateBack'])
Z([3,'header-icon'])
Z([3,'header-text'])
Z([3,'优惠券'])
Z([3,'sub-tab-view'])
Z([[7],[3,'navList']])
Z([3,'index'])
Z([3,'checkSubTab'])
Z([a,[3,'sub-tab-item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeType']],[[6],[[7],[3,'item']],[3,'type']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'count']],[1,0]])
Z([3,'title-2'])
Z([a,[3,'('],[[6],[[7],[3,'item']],[3,'count']],[3,')']])
Z([3,'sub-tab-active'])
Z([3,'changeSwiper'])
Z([3,'swiper-view'])
Z([[7],[3,'current']])
Z([3,'200'])
Z(z[8])
Z(z[9])
Z([3,'handleScroll'])
Z([3,'loadCoupons'])
Z([3,'swiper-item'])
Z([a,[3,'scroll-'],z[12]])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'swiperData']],[3,'length']],[1,0]])
Z([3,'s-v'])
Z([3,'sIndex'])
Z([3,'it'])
Z([[6],[[7],[3,'item']],[3,'swiperData']])
Z(z[31])
Z([3,'couponItem'])
Z([[6],[[7],[3,'it']],[3,'id']])
Z([[6],[[7],[3,'it']],[3,'title']])
Z([[6],[[7],[3,'it']],[3,'miniAppToUseUrl']])
Z([[7],[3,'fromPage']])
Z([[7],[3,'it']])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'complete']])
Z([3,'bottom-text'])
Z([3,'没有更多券了'])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'complete']]])
Z(z[43])
Z([3,'加载中...'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'count']],[1,0]],[[2,'=='],[[7],[3,'isLoading']],[1,false]]])
Z([3,'empty-page-view'])
Z([3,'e-page-container'])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'e-pgae'])
Z([3,'empty-image'])
Z([3,'https://p0.meituan.net/travelcube/5333ea24b65195bd1e34377d74f13ba737084.png'])
Z([3,'e-title'])
Z([3,'您还没有抵用券'])
Z(z[52])
Z([3,'error-image'])
Z([3,'https://p1.meituan.net/travelcube/a1776305d17478e76520d934e834c5a830787.png'])
Z(z[55])
Z([3,'网络加载失败，请稍后再试～'])
Z([3,'handleErrBtn'])
Z([3,'e-btn'])
Z([3,' 重新搜索 '])
Z([[2,'!=='],[[7],[3,'fromPage']],[[7],[3,'fromPageTypeH5']]])
Z([[7],[3,'bottomTabs']])
Z([3,'20002'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_5=true;
var x=['./traffic-home/pages/coupon/coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_5_1()
var aLH=_n('view')
_rz(z,aLH,'class',0,e,s,gg)
var eNH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var bOH=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
_(eNH,bOH)
var oPH=_n('text')
_rz(z,oPH,'class',5,e,s,gg)
var xQH=_oz(z,6,e,s,gg)
_(oPH,xQH)
_(eNH,oPH)
_(aLH,eNH)
var oRH=_n('view')
_rz(z,oRH,'class',7,e,s,gg)
var fSH=_v()
_(oRH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-tab',3],[],oVH,hUH,gg)
var t1H=_n('text')
var e2H=_oz(z,14,oVH,hUH,gg)
_(t1H,e2H)
_(lYH,t1H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,15,oVH,hUH,gg)){aZH.wxVkey=1
var b3H=_n('text')
_rz(z,b3H,'class',16,oVH,hUH,gg)
var o4H=_oz(z,17,oVH,hUH,gg)
_(b3H,o4H)
_(aZH,b3H)
}
var x5H=_n('view')
_rz(z,x5H,'class',18,oVH,hUH,gg)
_(lYH,x5H)
aZH.wxXCkey=1
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=2
_2z(z,8,cTH,e,s,gg,fSH,'item','index','index')
_(aLH,oRH)
var o6H=_mz(z,'swiper',['bindchange',19,'class',1,'current',2,'duration',3],[],e,s,gg)
var f7H=_v()
_(o6H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_n('swiper-item')
var aDI=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',25,'bindscrolltolower',1,'class',2,'id',3],[],o0H,h9H,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,29,o0H,h9H,gg)){tEI.wxVkey=1
var bGI=_n('view')
_rz(z,bGI,'class',30,o0H,h9H,gg)
var oJI=_v()
_(bGI,oJI)
var fKI=function(hMI,cLI,oNI,gg){
var oPI=_mz(z,'view',['class',35,'data-couponid',1,'data-coupontitle',2,'data-miniAppToUseUrl',3],[],hMI,cLI,gg)
var lQI=_mz(z,'couponItem',['fromPage',39,'info',1,'type',2],[],hMI,cLI,gg)
_(oPI,lQI)
_(oNI,oPI)
return oNI
}
oJI.wxXCkey=4
_2z(z,33,fKI,o0H,h9H,gg,oJI,'it','sIndex','sIndex')
var oHI=_v()
_(bGI,oHI)
if(_oz(z,42,o0H,h9H,gg)){oHI.wxVkey=1
var aRI=_n('text')
_rz(z,aRI,'class',43,o0H,h9H,gg)
var tSI=_oz(z,44,o0H,h9H,gg)
_(aRI,tSI)
_(oHI,aRI)
}
var xII=_v()
_(bGI,xII)
if(_oz(z,45,o0H,h9H,gg)){xII.wxVkey=1
var eTI=_n('text')
_rz(z,eTI,'class',46,o0H,h9H,gg)
var bUI=_oz(z,47,o0H,h9H,gg)
_(eTI,bUI)
_(xII,eTI)
}
oHI.wxXCkey=1
xII.wxXCkey=1
_(tEI,bGI)
}
var eFI=_v()
_(aDI,eFI)
if(_oz(z,48,o0H,h9H,gg)){eFI.wxVkey=1
var oVI=_n('view')
_rz(z,oVI,'class',49,o0H,h9H,gg)
var xWI=_n('view')
_rz(z,xWI,'class',50,o0H,h9H,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,51,o0H,h9H,gg)){oXI.wxVkey=1
var fYI=_n('view')
_rz(z,fYI,'class',52,o0H,h9H,gg)
var cZI=_mz(z,'image',['class',53,'src',1],[],o0H,h9H,gg)
_(fYI,cZI)
var h1I=_n('text')
_rz(z,h1I,'class',55,o0H,h9H,gg)
var o2I=_oz(z,56,o0H,h9H,gg)
_(h1I,o2I)
_(fYI,h1I)
_(oXI,fYI)
}
else{oXI.wxVkey=2
var c3I=_n('view')
_rz(z,c3I,'class',57,o0H,h9H,gg)
var o4I=_mz(z,'image',['class',58,'src',1],[],o0H,h9H,gg)
_(c3I,o4I)
var l5I=_n('text')
_rz(z,l5I,'class',60,o0H,h9H,gg)
var a6I=_oz(z,61,o0H,h9H,gg)
_(l5I,a6I)
_(c3I,l5I)
var t7I=_mz(z,'view',['bindtap',62,'class',1],[],o0H,h9H,gg)
var e8I=_oz(z,64,o0H,h9H,gg)
_(t7I,e8I)
_(c3I,t7I)
_(oXI,c3I)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
oXI.wxXCkey=3
_(oVI,xWI)
_(eFI,oVI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
eFI.wxXCkey=3
_(lCI,aDI)
_(cAI,lCI)
return cAI
}
f7H.wxXCkey=4
_2z(z,23,c8H,e,s,gg,f7H,'item','index','index')
_(aLH,o6H)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,65,e,s,gg)){tMH.wxVkey=1
var b9I=_mz(z,'switch-tab',['bottomIcons',66,'currentId',1],[],e,s,gg)
_(tMH,b9I)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
_(r,aLH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = [$gwx86_XC_5, './traffic-home/pages/coupon/coupons.wxml'];else __wxAppCode__['traffic-home/pages/coupon/coupons.wxml'] = $gwx86_XC_5( './traffic-home/pages/coupon/coupons.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/coupon/coupons.wxss'] = setCssToHead(["body{background-color:#f5f5f7;height:100%}\n.",[1],"coupons-container{background:#f5f5f7;height:100%}\n.",[1],"coupons-header{align-items:center;background:#fff;display:flex;width:100%}\n.",[1],"header-icon{background-image:url(\x22https://p0.meituan.net/travelcube/6afd015afd1c1a4cb59d43ff238fa4c2673.png\x22);background-repeat:no-repeat;background-size:cover;height:",[0,42],";margin-left:",[0,30],";width:",[0,42],"}\n.",[1],"header-text{color:rgba(0,0,0,.84);flex:1;font-size:",[0,34],";font-weight:700;margin-right:",[0,72],";text-align:center}\n.",[1],"swiper-view{height:calc(100% - ",[0,88],")}\n.",[1],"swiper-item{height:100%}\n.",[1],"s-v{align-items:center;display:flex;flex-direction:column;padding-bottom:",[0,180],"}\n.",[1],"empty-page-view{height:calc(100% - ",[0,88],")}\n.",[1],"bottom-text{color:#999;font-size:",[0,24],";padding-top:",[0,24],"}\n.",[1],"e-page-container{flex-direction:row;height:100%}\n.",[1],"e-page-container,.",[1],"e-pgae{align-items:center;display:flex}\n.",[1],"e-pgae{flex-direction:column;margin:0 auto}\n.",[1],"empty-image{height:",[0,180],";width:",[0,290],"}\n.",[1],"error-image{height:",[0,252],";width:",[0,320],"}\n.",[1],"e-title{color:rgba(0,0,0,.6);font-size:",[0,28],";font-weight:400;margin-top:",[0,20],"}\n.",[1],"e-btn,.",[1],"e-title{font-family:PingFang SC;text-align:center}\n.",[1],"e-btn{background-image:linear-gradient(-45deg,#ffeb85,#fece00);background:#ffd100;border-radius:",[0,200],";color:rgba(0,0,0,.84);font-size:",[0,26],";line-height:",[0,37],";margin-top:",[0,60],";padding:",[0,10]," ",[0,30],"}\n.",[1],"sub-tab-view{background:#fff;display:flex;height:",[0,88],";justify-content:space-around;padding-left:",[0,38],";padding-right:",[0,38],";position:relative}\n.",[1],"sub-tab-item{color:rgba(0,0,0,.84);flex:1;font-family:PingFang SC;font-size:",[0,30],";line-height:",[0,88],";text-align:center}\n.",[1],"sub-tab-item.",[1],"active{font-weight:700}\n.",[1],"sub-tab-active{background:#ffd100;border-radius:",[0,77]," ",[0,77]," 0 0;display:none;height:",[0,6],";margin:0 auto;position:relative;top:",[0,-6],";width:",[0,135],"}\n.",[1],"sub-tab-item.",[1],"active\x3e.",[1],"sub-tab-active{display:block}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/pages/coupon/coupons.wxss:1:1)",{path:"./traffic-home/pages/coupon/coupons.wxss"});
}$gwx86_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_6 || [];
function gz$gwx86_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-default'])
Z([3,'boxList'])
Z([3,'item'])
Z([[7],[3,'toolBoxList']])
Z([3,'id'])
Z([3,'clickImage'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'toolBoxList']],[3,'length']],[1,2]],[1,'twoToolBox'],[1,'threeToolBox']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'needLogin']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'redirectUrl']])
Z([3,'text'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'desc'])
Z([a,[[6],[[7],[3,'item']],[3,'desc']]])
Z([3,'image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z([[2,'>'],[[6],[[7],[3,'salesSpecialAreaList']],[3,'length']],[1,0]])
Z([3,'clickBottomImage'])
Z([3,'specialArea'])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'needLogin']])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'redirectUrl']])
Z(z[17])
Z([[6],[[6],[[7],[3,'salesSpecialAreaList']],[1,0]],[3,'imageUrl']])
Z([3,'width: 100%; border-radius: 26rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_6=true;
var x=['./traffic-home/pages/index/components/activity-area/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_6_1()
var xAJ=_n('view')
var oBJ=_n('view')
_rz(z,oBJ,'class',0,e,s,gg)
var cDJ=_n('view')
_rz(z,cDJ,'class',1,e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
var oFJ=function(oHJ,cGJ,lIJ,gg){
var tKJ=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-login',3,'data-title',4,'data-url',5],[],oHJ,cGJ,gg)
var eLJ=_n('view')
_rz(z,eLJ,'class',11,oHJ,cGJ,gg)
var bMJ=_n('text')
_rz(z,bMJ,'class',12,oHJ,cGJ,gg)
var oNJ=_oz(z,13,oHJ,cGJ,gg)
_(bMJ,oNJ)
_(eLJ,bMJ)
var xOJ=_n('text')
_rz(z,xOJ,'class',14,oHJ,cGJ,gg)
var oPJ=_oz(z,15,oHJ,cGJ,gg)
_(xOJ,oPJ)
_(eLJ,xOJ)
_(tKJ,eLJ)
var fQJ=_mz(z,'image',['class',16,'mode',1,'src',2],[],oHJ,cGJ,gg)
_(tKJ,fQJ)
_(lIJ,tKJ)
return lIJ
}
hEJ.wxXCkey=4
_2z(z,3,oFJ,e,s,gg,hEJ,'item','index','id')
_(oBJ,cDJ)
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,19,e,s,gg)){fCJ.wxVkey=1
var cRJ=_mz(z,'view',['bindtap',20,'class',1,'data-login',2,'data-url',3],[],e,s,gg)
var hSJ=_mz(z,'image',['mode',24,'src',1,'style',2],[],e,s,gg)
_(cRJ,hSJ)
_(fCJ,cRJ)
}
fCJ.wxXCkey=1
fCJ.wxXCkey=3
_(xAJ,oBJ)
_(r,xAJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/activity-area/index.wxml'] = [$gwx86_XC_6, './traffic-home/pages/index/components/activity-area/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/activity-area/index.wxml'] = $gwx86_XC_6( './traffic-home/pages/index/components/activity-area/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/activity-area/index.wxss'] = setCssToHead(["::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"activity-default{display:flex;flex-direction:column;margin-left:",[0,18],";margin-top:",[0,18],";position:relative}\n.",[1],"boxList{display:flex;overflow-x:auto;white-space:nowrap}\n.",[1],"twoToolBox{width:",[0,348],"}\n.",[1],"threeToolBox,.",[1],"twoToolBox{background:#fff;border-radius:13px;display:flex;height:",[0,168],";margin-bottom:",[0,18],";margin-right:",[0,18],"}\n.",[1],"threeToolBox{flex-shrink:0;width:",[0,330],"}\n.",[1],"threeToolBox .",[1],"text,.",[1],"twoToolBox .",[1],"text{display:flex;flex-direction:column;margin-left:",[0,36],"}\n.",[1],"threeToolBox .",[1],"title,.",[1],"twoToolBox .",[1],"title{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:700;margin-top:",[0,44],"}\n.",[1],"threeToolBox .",[1],"desc,.",[1],"twoToolBox .",[1],"desc{color:rgba(0,0,0,.42);font-size:",[0,24],";margin-top:",[0,6],"}\n.",[1],"twoToolBox .",[1],"image{height:",[0,96],";margin-top:",[0,39],";width:",[0,96],"}\n.",[1],"threeToolBox .",[1],"image,.",[1],"twoToolBox .",[1],"image{display:block;margin-left:auto;margin-right:",[0,24],"}\n.",[1],"threeToolBox .",[1],"image{height:",[0,85.5],";margin-top:",[0,41.3],";width:",[0,72.7],"}\n.",[1],"specialArea{height:",[0,168],";margin-right:",[0,18],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/pages/index/components/activity-area/index.wxss:1:1)",{path:"./traffic-home/pages/index/components/activity-area/index.wxss"});
}$gwx86_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_7 || [];
function gz$gwx86_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'tipsInfo']],[3,'title']],[[2,'!'],[[7],[3,'closeTab']]]])
Z([3,'tip-container'])
Z([3,'tip-icon'])
Z([[2,'||'],[[6],[[7],[3,'tipsInfo']],[3,'icon']],[1,'https://p0.meituan.net/travelcube/05887c891f6bf2ffaf1dfdfa76ca6910815.png']])
Z([3,'tip-title'])
Z([a,[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([3,'tipsClick'])
Z([3,'tip-next'])
Z([[2,'?:'],[[6],[[7],[3,'tipsInfo']],[3,'canClose']],[1,'https://p0.meituan.net/travelcube/b2f5567c1b9b710b561bafee99a5ce33637.png'],[1,'https://p0.meituan.net/travelcube/f66c60641bc1f3ee6837b08ae3b6598b406.png']])
Z([3,'half-modal-external-class'])
Z([[7],[3,'tipModalData']])
Z([3,'tip-dialog'])
Z([1,true])
Z([3,'true'])
Z([1,false])
Z([[6],[[7],[3,'tipsInfo']],[3,'context']])
Z([3,'index'])
Z([3,'tip-view'])
Z([3,'tIndex'])
Z([3,'tip'])
Z([[6],[[6],[[7],[3,'tipsInfo']],[3,'contents']],[[7],[3,'index']]])
Z(z[18])
Z([3,'jumpHandler'])
Z([3,'tip-content'])
Z([[7],[3,'tip']])
Z([a,[[6],[[7],[3,'tip']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_7=true;
var x=['./traffic-home/pages/index/components/business-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_7_1()
var cUJ=_v()
_(r,cUJ)
if(_oz(z,0,e,s,gg)){cUJ.wxVkey=1
var oVJ=_n('view')
_rz(z,oVJ,'class',1,e,s,gg)
var lWJ=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oVJ,lWJ)
var aXJ=_n('text')
_rz(z,aXJ,'class',4,e,s,gg)
var tYJ=_oz(z,5,e,s,gg)
_(aXJ,tYJ)
_(oVJ,aXJ)
var eZJ=_mz(z,'image',['bind:tap',6,'class',1,'src',2],[],e,s,gg)
_(oVJ,eZJ)
_(cUJ,oVJ)
var b1J=_mz(z,'half-modal',['containerClass',9,'modalData',1],[],e,s,gg)
var o2J=_mz(z,'scroll-view',['class',11,'enableFlex',1,'scrollY',2,'throttle',3],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
var o4J=function(c6J,f5J,h7J,gg){
var c9J=_n('view')
_rz(z,c9J,'class',17,c6J,f5J,gg)
var o0J=_v()
_(c9J,o0J)
var lAK=function(tCK,aBK,eDK,gg){
var oFK=_mz(z,'text',['bind:tap',22,'class',1,'data-info',2],[],tCK,aBK,gg)
var xGK=_oz(z,25,tCK,aBK,gg)
_(oFK,xGK)
_(eDK,oFK)
return eDK
}
o0J.wxXCkey=2
_2z(z,20,lAK,c6J,f5J,gg,o0J,'tip','tIndex','tIndex')
_(h7J,c9J)
return h7J
}
x3J.wxXCkey=2
_2z(z,15,o4J,e,s,gg,x3J,'item','index','index')
_(b1J,o2J)
_(cUJ,b1J)
}
cUJ.wxXCkey=1
cUJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/business-tip/index.wxml'] = [$gwx86_XC_7, './traffic-home/pages/index/components/business-tip/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/business-tip/index.wxml'] = $gwx86_XC_7( './traffic-home/pages/index/components/business-tip/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/business-tip/index.wxss'] = setCssToHead([".",[1],"tip-container{align-items:center;background-color:#fffae0;border-radius:",[0,12],";display:flex;height:",[0,78],";margin-left:",[0,36],";margin-right:",[0,36],";margin-top:",[0,24],"}\n.",[1],"tip-icon{height:",[0,26],";margin-left:",[0,24],";width:",[0,26],"}\n.",[1],"tip-title{color:#c28100;flex:1;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;margin-left:",[0,12],";margin-right:",[0,12],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"tip-next{height:",[0,24],";padding:",[0,24],";width:",[0,24],"}\n.",[1],"half-modal-external-class{display:flex;margin-bottom:0!important;max-height:80vh!important;min-height:30vh!important}\n.",[1],"tip-dialog{align-items:flex-start;display:flex;flex-direction:column;justify-content:flex-start;margin:",[0,12]," ",[0,36]," ",[0,68],"}\n.",[1],"tip-view{display:block;margin-top:",[0,30],";position:relative;text-align:left}\n.",[1],"tip-content{color:rgba(0,0,0,.72);font-family:PingFang SC;font-size:",[0,32],";font-weight:400;line-height:",[0,45],";text-align:left}\n",],undefined,{path:"./traffic-home/pages/index/components/business-tip/index.wxss"});
}$gwx86_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_8 || [];
function gz$gwx86_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[6],[[7],[3,'bannerList']],[3,'length']]])
Z([a,[3,'banner '],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'iphonex'],[1,'']]])
Z([3,'true'])
Z([3,'swiperChange'])
Z([3,'item'])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z([3,'jump'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([3,'bannerLoad'])
Z(z[9])
Z([3,'widthFix'])
Z([[2,'?:'],[[7],[3,'iPhoneX']],[[2,'||'],[[6],[[7],[3,'item']],[3,'imageUrlForIphoneX']],[[6],[[7],[3,'item']],[3,'imageUrl']]],[[6],[[7],[3,'item']],[3,'imageUrl']]])
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]]])
Z([a,[3,'dots '],z[1][2]])
Z(z[5])
Z(z[6])
Z([a,[3,'dot'],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'current']]],[1,' active'],[1,'']]])
Z([3,'no-banner'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_8=true;
var x=['./traffic-home/pages/index/components/header-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_8_1()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
var cJK=_n('view')
_rz(z,cJK,'class',1,e,s,gg)
var oLK=_mz(z,'swiper',['autoplay',2,'bindchange',1],[],e,s,gg)
var cMK=_v()
_(oLK,cMK)
var oNK=function(aPK,lOK,tQK,gg){
var bSK=_n('swiper-item')
var oTK=_mz(z,'view',['bind:tap',7,'class',1,'data-info',2],[],aPK,lOK,gg)
var xUK=_mz(z,'image',['bindload',10,'data-info',1,'mode',2,'src',3],[],aPK,lOK,gg)
_(oTK,xUK)
_(bSK,oTK)
_(tQK,bSK)
return tQK
}
cMK.wxXCkey=4
_2z(z,5,oNK,e,s,gg,cMK,'item','index','index')
_(cJK,oLK)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,14,e,s,gg)){hKK.wxVkey=1
var oVK=_n('view')
_rz(z,oVK,'class',15,e,s,gg)
var fWK=_v()
_(oVK,fWK)
var cXK=function(oZK,hYK,c1K,gg){
var l3K=_n('view')
_rz(z,l3K,'class',18,oZK,hYK,gg)
_(c1K,l3K)
return c1K
}
fWK.wxXCkey=2
_2z(z,16,cXK,e,s,gg,fWK,'item','index','index')
_(hKK,oVK)
}
hKK.wxXCkey=1
_(fIK,cJK)
}
else{fIK.wxVkey=2
var a4K=_n('view')
_rz(z,a4K,'class',19,e,s,gg)
_(fIK,a4K)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/header-banner/index.wxml'] = [$gwx86_XC_8, './traffic-home/pages/index/components/header-banner/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/header-banner/index.wxml'] = $gwx86_XC_8( './traffic-home/pages/index/components/header-banner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/header-banner/index.wxss'] = setCssToHead([".",[1],"banner{height:",[0,584],";left:0;position:absolute;top:0;width:100%}\n.",[1],"banner wx-swiper,.",[1],"banner wx-swiper .",[1],"swiper-item{height:100%;width:100%}\n.",[1],"banner wx-swiper .",[1],"swiper-item wx-image{width:100%}\n.",[1],"no-banner{background-image:linear-gradient(#d9d9d9,#f5f5f7);height:",[0,584],";top:0;width:100%}\n.",[1],"dots,.",[1],"no-banner{left:0;position:absolute}\n.",[1],"dots{display:flex;justify-content:center;right:0;top:",[0,272],"}\n.",[1],"dots.",[1],"iphonex{top:",[0,315],"}\n.",[1],"dots .",[1],"dot{background:hsla(0,0%,100%,.3);height:",[0,6],";margin:0 ",[0,4],";transition:all .6s;width:",[0,6],"}\n.",[1],"dots .",[1],"dot.",[1],"active{background:#fff;width:",[0,12],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./traffic-home/pages/index/components/header-banner/index.wxss:1:139)",{path:"./traffic-home/pages/index/components/header-banner/index.wxss"});
}$gwx86_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_9 || [];
function gz$gwx86_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pickDate'])
Z([a,[3,'search-dispatch-day '],[[2,'?:'],[[7],[3,'bottomLine']],[1,'bottom-line'],[1,'']]])
Z([3,'dispatch-day-date'])
Z([a,[[6],[[7],[3,'startDate']],[3,'day']]])
Z([3,'dispatch-day-tip'])
Z([a,[[6],[[7],[3,'startDate']],[3,'customTip']]])
Z([[7],[3,'showLunar']])
Z([3,'dispatch-day-dec'])
Z([a,[[7],[3,'lunarDay']]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_9=true;
var x=['./traffic-home/pages/index/components/search-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_9_1()
var e6K=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var o8K=_n('text')
_rz(z,o8K,'class',2,e,s,gg)
var x9K=_oz(z,3,e,s,gg)
_(o8K,x9K)
_(e6K,o8K)
var o0K=_n('text')
_rz(z,o0K,'class',4,e,s,gg)
var fAL=_oz(z,5,e,s,gg)
_(o0K,fAL)
_(e6K,o0K)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,6,e,s,gg)){b7K.wxVkey=1
var cBL=_n('text')
_rz(z,cBL,'class',7,e,s,gg)
var hCL=_oz(z,8,e,s,gg)
_(cBL,hCL)
_(b7K,cBL)
}
b7K.wxXCkey=1
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-calendar/index.wxml'] = [$gwx86_XC_9, './traffic-home/pages/index/components/search-calendar/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-calendar/index.wxml'] = $gwx86_XC_9( './traffic-home/pages/index/components/search-calendar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/search-calendar/index.wxss'] = setCssToHead([".",[1],"search-dispatch-day{align-items:center;background:#fff;display:flex;height:",[0,105],";margin-left:",[0,36],";margin-right:",[0,26],"}\n.",[1],"search-dispatch-day.",[1],"bottom-line{border-bottom:",[0,1]," solid rgba(0,0,0,.12)}\n.",[1],"search-dispatch-day .",[1],"dispatch-day-date,.",[1],"search-dispatch-day .",[1],"dispatch-day-tip{color:rgba(0,0,0,.84);font-family:PingFang SC;font-size:",[0,36],";font-weight:700}\n.",[1],"search-dispatch-day .",[1],"dispatch-day-tip{margin-left:",[0,6],"}\n.",[1],"search-dispatch-day .",[1],"dispatch-day-dec{color:rgba(0,0,0,.72);font-family:PingFang SC;font-size:",[0,24],";font-weight:400;margin-left:",[0,18],";margin-top:",[0,12],"}\n",],undefined,{path:"./traffic-home/pages/index/components/search-calendar/index.wxss"});
}$gwx86_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_10 || [];
function gz$gwx86_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-city-container'])
Z([3,'search-city'])
Z([3,'pickCityFrom'])
Z([a,[3,'select-from-city '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isSwaping']],[1,'select-city-left'],[1,'']],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'city']],[3,'fromCity']],[3,'cityName']],[1,'has-city'],[1,'']]])
Z([a,[3,' '],[[2,'||'],[[7],[3,'fromCity']],[1,'请选择']],[3,' ']])
Z([3,'swap-city'])
Z([3,'swap-city-image'])
Z([[7],[3,'swapImage']])
Z([3,'swapCity'])
Z([a,[3,'swap-city '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isSwaping']],[1,'swap-city-rotate'],[1,'']]])
Z(z[6])
Z([3,'https://p0.meituan.net/travelcube/02cc27e4d8c04effcfc968dea8d806e31773.png'])
Z([3,'pickCityTo'])
Z([a,[3,'select-to-city '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isSwaping']],[1,'select-city-right'],[1,'']],z[3][3],[[2,'?:'],[[6],[[6],[[7],[3,'city']],[3,'toCity']],[3,'cityName']],[1,'has-city'],[1,'']]])
Z([a,z[4][1],[[2,'||'],[[7],[3,'toCity']],[1,'请选择']],z[4][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_10=true;
var x=['./traffic-home/pages/index/components/search-city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_10_1()
var cEL=_n('view')
_rz(z,cEL,'class',0,e,s,gg)
var oFL=_n('view')
_rz(z,oFL,'class',1,e,s,gg)
var lGL=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var aHL=_oz(z,4,e,s,gg)
_(lGL,aHL)
_(oFL,lGL)
var tIL=_n('view')
_rz(z,tIL,'class',5,e,s,gg)
var eJL=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(tIL,eJL)
_(oFL,tIL)
var bKL=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oLL=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(bKL,oLL)
_(oFL,bKL)
var xML=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var oNL=_oz(z,14,e,s,gg)
_(xML,oNL)
_(oFL,xML)
_(cEL,oFL)
_(r,cEL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = [$gwx86_XC_10, './traffic-home/pages/index/components/search-city/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-city/index.wxml'] = $gwx86_XC_10( './traffic-home/pages/index/components/search-city/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/search-city/index.wxss'] = setCssToHead([".",[1],"search-city-container{background:#fff;padding:0 ",[0,36],"}\n.",[1],"search-city-container .",[1],"search-city{border-bottom:",[0,1]," solid #eee;color:rgba(0,0,0,.24);display:flex;font-size:",[0,36],";font-weight:700;padding-bottom:",[0,28],";padding-top:",[0,29],";position:relative}\n.",[1],"search-city-container .",[1],"search-city .",[1],"has-city{color:rgba(0,0,0,.84)}\n.",[1],"search-city-container .",[1],"search-city .",[1],"swap-city{height:",[0,66],";left:0;margin:auto;position:absolute;right:0;width:",[0,66],"}\n.",[1],"search-city-container .",[1],"search-city .",[1],"swap-city .",[1],"swap-city-image{height:",[0,66],";vertical-align:text-top;width:",[0,66],"}\n.",[1],"search-city-container .",[1],"search-city .",[1],"swap-city-rotate{transform:rotate(180deg);transition:all .3s ease-in-out}\n.",[1],"search-city-container .",[1],"search-city .",[1],"select-from-city,.",[1],"search-city-container .",[1],"search-city .",[1],"select-to-city{flex:1;line-height:",[0,66],";opacity:1;transition:all .25s ease-in-out}\n.",[1],"search-city-container .",[1],"search-city .",[1],"select-city-left{opacity:0;transform:translate(100%)}\n.",[1],"search-city-container .",[1],"search-city .",[1],"select-city-right{opacity:0;transform:translate(-100%)}\n.",[1],"search-city-container .",[1],"search-city .",[1],"select-to-city{text-align:right}\n",],undefined,{path:"./traffic-home/pages/index/components/search-city/index.wxss"});
}$gwx86_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_11 || [];
function gz$gwx86_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'>'],[[6],[[7],[3,'searchHistory']],[3,'length']],[1,0]],[1,'search-historys'],[1,'search-historys-none']])
Z([3,'history'])
Z([[7],[3,'searchHistory']])
Z([3,'unique'])
Z([3,'selectHistory'])
Z([3,'search-history'])
Z([[7],[3,'index']])
Z([3,'history-city'])
Z([a,[[6],[[6],[[7],[3,'history']],[3,'fromCity']],[3,'cityName']],[3,'-'],[[6],[[6],[[7],[3,'history']],[3,'toCity']],[3,'cityName']]])
Z([[2,'>'],[[6],[[7],[3,'searchHistory']],[3,'length']],[1,0]])
Z(z[5])
Z([3,'clearHistory'])
Z([3,'history-clear'])
Z([3,'清除'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_11=true;
var x=['./traffic-home/pages/index/components/search-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_11_1()
var cPL=_n('view')
_rz(z,cPL,'class',0,e,s,gg)
var oRL=_v()
_(cPL,oRL)
var cSL=function(lUL,oTL,aVL,gg){
var eXL=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],lUL,oTL,gg)
var bYL=_n('view')
_rz(z,bYL,'class',7,lUL,oTL,gg)
var oZL=_oz(z,8,lUL,oTL,gg)
_(bYL,oZL)
_(eXL,bYL)
_(aVL,eXL)
return aVL
}
oRL.wxXCkey=2
_2z(z,2,cSL,e,s,gg,oRL,'history','index','unique')
var hQL=_v()
_(cPL,hQL)
if(_oz(z,9,e,s,gg)){hQL.wxVkey=1
var x1L=_n('view')
_rz(z,x1L,'class',10,e,s,gg)
var o2L=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var f3L=_oz(z,13,e,s,gg)
_(o2L,f3L)
_(x1L,o2L)
_(hQL,x1L)
}
hQL.wxXCkey=1
_(r,cPL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/search-history/index.wxml'] = [$gwx86_XC_11, './traffic-home/pages/index/components/search-history/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/search-history/index.wxml'] = $gwx86_XC_11( './traffic-home/pages/index/components/search-history/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/search-history/index.wxss'] = setCssToHead([".",[1],"search-historys{margin-left:",[0,30],";margin-right:",[0,30],";overflow-x:auto;white-space:nowrap}\n.",[1],"search-historys-none{margin-bottom:",[0,6],"}\n.",[1],"search-historys .",[1],"search-history{display:inline-block;margin-bottom:",[0,36],";margin-right:",[0,36],"}\n.",[1],"search-historys .",[1],"search-history .",[1],"history-city,.",[1],"search-historys .",[1],"search-history .",[1],"history-clear{color:rgba(0,0,0,.6);display:inline-block;font-size:",[0,24],"}\n.",[1],"search-historys .",[1],"search-history:last-child{margin-right:0}\n",],undefined,{path:"./traffic-home/pages/index/components/search-history/index.wxss"});
}$gwx86_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_12 || [];
function gz$gwx86_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]])
Z([3,'business-card'])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([[7],[3,'startDate']])
Z([3,'search'])
Z([3,'search-btn'])
Z([3,'搜索'])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z([[7],[3,'searchHistory']])
Z([[7],[3,'dateRange']])
Z([3,'onDateSelect'])
Z([[7],[3,'calendarDays']])
Z([[7],[3,'calendarModalData']])
Z([1,true])
Z([[6],[[7],[3,'startDate']],[3,'customDay']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_12=true;
var x=['./traffic-home/pages/index/components/tab-bus/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_12_1()
var h5L=_v()
_(r,h5L)
if(_oz(z,0,e,s,gg)){h5L.wxVkey=1
var o6L=_n('view')
_rz(z,o6L,'class',1,e,s,gg)
var c7L=_mz(z,'search-city',['bind:pickCityFrom',2,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(o6L,c7L)
var o8L=_mz(z,'search-calendar',['bind:pickDate',7,'startDate',1],[],e,s,gg)
_(o6L,o8L)
var l9L=_mz(z,'view',['bind:tap',9,'class',1],[],e,s,gg)
var a0L=_oz(z,11,e,s,gg)
_(l9L,a0L)
_(o6L,l9L)
var tAM=_mz(z,'search-history',['bind:clearHistory',12,'bind:selectHistory',1,'searchHistory',2],[],e,s,gg)
_(o6L,tAM)
var eBM=_mz(z,'calendar',['avaliableDispatchDays',15,'bind:onDateSelect',1,'calendarDays',2,'calendarModalData',3,'completionMonth',4,'startDate',5],[],e,s,gg)
_(o6L,eBM)
_(h5L,o6L)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = [$gwx86_XC_12, './traffic-home/pages/index/components/tab-bus/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = $gwx86_XC_12( './traffic-home/pages/index/components/tab-bus/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxss'] = setCssToHead([".",[1],"business-card{background-color:#fff;border-radius:0 0 ",[0,26]," ",[0,26],";display:flex;flex-direction:column;margin-left:",[0,18],";margin-right:",[0,18],"}\n.",[1],"search-btn{background:#ffd100;border-radius:",[0,45],";color:rgba(0,0,0,.84);font-family:PingFang SC;font-size:",[0,30],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin:",[0,6]," ",[0,36]," ",[0,30],";text-align:center}\n",],undefined,{path:"./traffic-home/pages/index/components/tab-bus/index.wxss"});
}$gwx86_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_13 || [];
function gz$gwx86_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'FLIGHT']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([[7],[3,'startDate']])
Z([3,'search'])
Z([3,'search-btn'])
Z([3,'搜索'])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_13=true;
var x=['./traffic-home/pages/index/components/tab-flight/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_13_1()
var oDM=_v()
_(r,oDM)
if(_oz(z,0,e,s,gg)){oDM.wxVkey=1
var xEM=_n('view')
_rz(z,xEM,'class',1,e,s,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,2,e,s,gg)){oFM.wxVkey=1
var fGM=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(oFM,fGM)
}
var cHM=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(xEM,cHM)
var hIM=_mz(z,'search-calendar',['bind:pickDate',10,'startDate',1],[],e,s,gg)
_(xEM,hIM)
var oJM=_mz(z,'view',['bind:tap',12,'class',1],[],e,s,gg)
var cKM=_oz(z,14,e,s,gg)
_(oJM,cKM)
_(xEM,oJM)
oFM.wxXCkey=1
oFM.wxXCkey=3
_(oDM,xEM)
}
oDM.wxXCkey=1
oDM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-flight/index.wxml'] = [$gwx86_XC_13, './traffic-home/pages/index/components/tab-flight/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-flight/index.wxml'] = $gwx86_XC_13( './traffic-home/pages/index/components/tab-flight/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/tab-flight/index.wxss'] = setCssToHead([".",[1],"business-card{background-color:#fff;border-radius:0 0 ",[0,26]," ",[0,26],";display:flex;flex-direction:column;margin-left:",[0,18],";margin-right:",[0,18],"}\n.",[1],"search-btn{background:#ffd100;border-radius:",[0,45],";color:rgba(0,0,0,.84);font-family:PingFang SC;font-size:",[0,30],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin:",[0,6]," ",[0,36]," ",[0,36],";text-align:center}\n",],undefined,{path:"./traffic-home/pages/index/components/tab-flight/index.wxss"});
}$gwx86_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_14 || [];
function gz$gwx86_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([1,true])
Z([[7],[3,'showChineseCalendar']])
Z([[7],[3,'startDate']])
Z([3,'search-option'])
Z([3,'selectTrainType'])
Z([3,'search-train-type'])
Z([3,'train-type-checkbox'])
Z([[2,'?:'],[[7],[3,'isHighSpeedRail']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'train-type-title'])
Z([3,'高铁动车'])
Z([3,'selectStudent'])
Z(z[16])
Z(z[17])
Z([[2,'?:'],[[7],[3,'isStudent']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z(z[19])
Z([3,'学生票'])
Z([3,'search'])
Z([3,'search-btn'])
Z([a,[[2,'?:'],[[7],[3,'isStudent']],[1,'学生票搜索'],[1,'搜索']]])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z(z[3])
Z([[7],[3,'searchHistory']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_14=true;
var x=['./traffic-home/pages/index/components/tab-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_14_1()
var lMM=_v()
_(r,lMM)
if(_oz(z,0,e,s,gg)){lMM.wxVkey=1
var aNM=_n('view')
_rz(z,aNM,'class',1,e,s,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,2,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(tOM,ePM)
}
var bQM=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(aNM,bQM)
var oRM=_mz(z,'search-calendar',['bind:pickDate',10,'bottomLine',1,'showLunar',2,'startDate',3],[],e,s,gg)
_(aNM,oRM)
var xSM=_n('view')
_rz(z,xSM,'class',14,e,s,gg)
var oTM=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var fUM=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oTM,fUM)
var cVM=_n('text')
_rz(z,cVM,'class',19,e,s,gg)
var hWM=_oz(z,20,e,s,gg)
_(cVM,hWM)
_(oTM,cVM)
_(xSM,oTM)
var oXM=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var cYM=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(oXM,cYM)
var oZM=_n('text')
_rz(z,oZM,'class',25,e,s,gg)
var l1M=_oz(z,26,e,s,gg)
_(oZM,l1M)
_(oXM,oZM)
_(xSM,oXM)
_(aNM,xSM)
var a2M=_mz(z,'view',['bind:tap',27,'class',1],[],e,s,gg)
var t3M=_oz(z,29,e,s,gg)
_(a2M,t3M)
_(aNM,a2M)
var e4M=_mz(z,'search-history',['bind:clearHistory',30,'bind:selectHistory',1,'business',2,'searchHistory',3],[],e,s,gg)
_(aNM,e4M)
tOM.wxXCkey=1
tOM.wxXCkey=3
_(lMM,aNM)
}
lMM.wxXCkey=1
lMM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = [$gwx86_XC_14, './traffic-home/pages/index/components/tab-train/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = $gwx86_XC_14( './traffic-home/pages/index/components/tab-train/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxss'] = setCssToHead([".",[1],"business-card{background-color:#fff;border-radius:0 0 ",[0,26]," ",[0,26],";display:flex;flex-direction:column;margin-left:",[0,18],";margin-right:",[0,18],"}\n.",[1],"search-btn{background:#ffd100;border-radius:",[0,45],";color:rgba(0,0,0,.84);font-family:PingFang SC;font-size:",[0,30],";font-weight:700;height:",[0,90],";line-height:",[0,90],";margin:",[0,36]," ",[0,36]," ",[0,30],";text-align:center}\n.",[1],"search-option{display:flex;justify-content:space-between;margin-left:",[0,36],";margin-right:",[0,36],";margin-top:",[0,36],"}\n.",[1],"search-option .",[1],"search-train-type{align-items:center;display:flex;height:",[0,33],"}\n.",[1],"search-train-type .",[1],"train-type-checkbox{height:",[0,30],";margin-bottom:",[0,1],";margin-right:",[0,13],";width:",[0,30],"}\n.",[1],"search-train-type .",[1],"train-type-title{color:rgba(0,0,0,.72);font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,33],"}\n",],undefined,{path:"./traffic-home/pages/index/components/tab-train/index.wxss"});
}$gwx86_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_15 || [];
function gz$gwx86_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'headerTap'])
Z([a,[3,'header-nav '],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'iphonex'],[1,'']]])
Z([3,'navigateBack'])
Z([3,'header-icon'])
Z([3,'header-text'])
Z([3,'火车票机票'])
Z([3,'main'])
Z([[7],[3,'bannerList']])
Z([a,[3,'home '],z[2][2]])
Z([[2,'!=='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'NONE']]])
Z([3,'business-tab'])
Z([3,'tabSelect'])
Z([a,[3,'tab-default '],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'icon-select'])
Z([3,'../../assets/flight-tab.png'])
Z([3,'tab-title'])
Z([3,'火车票'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]])
Z([3,'flight-left'])
Z([3,'../../assets/flight-left.png'])
Z(z[12])
Z([a,z[13][1],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'FLIGHT']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'FLIGHT']])
Z(z[20])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'机票'])
Z(z[15])
Z([3,'train-left'])
Z([3,'../../assets/flight-right.png'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]])
Z([3,'bus-right'])
Z(z[22])
Z(z[12])
Z([a,z[13][1],[[2,'?:'],[[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]],[1,'tab-select'],[1,'']]])
Z([[6],[[7],[3,'BusinessType']],[3,'BUS']])
Z(z[34])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'汽车票'])
Z(z[20])
Z([3,'flight-right'])
Z(z[33])
Z([[7],[3,'businessType']])
Z([3,'tab-train'])
Z(z[48])
Z([3,'tab-flight'])
Z(z[48])
Z([3,'tab-bus'])
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'NONE']]])
Z([3,'bussiness-default'])
Z([3,'widthFix'])
Z([3,'../../assets/home_tab_default.png'])
Z([3,'width: 100%'])
Z([[7],[3,'salesSpecialAreaList']])
Z([[7],[3,'toolBoxList']])
Z([[7],[3,'bottomTabs']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_15=true;
var x=['./traffic-home/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_15_1()
var o6M=_n('view')
_rz(z,o6M,'class',0,e,s,gg)
var x7M=_mz(z,'view',['catch:tap',1,'class',1],[],e,s,gg)
var o8M=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
_(x7M,o8M)
var f9M=_n('text')
_rz(z,f9M,'class',5,e,s,gg)
var c0M=_oz(z,6,e,s,gg)
_(f9M,c0M)
_(x7M,f9M)
_(o6M,x7M)
var hAN=_n('view')
_rz(z,hAN,'class',7,e,s,gg)
var oBN=_n('header-banner')
_rz(z,oBN,'bannerList',8,e,s,gg)
_(hAN,oBN)
var cCN=_n('view')
_rz(z,cCN,'class',9,e,s,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,10,e,s,gg)){oDN.wxVkey=1
var aFN=_n('view')
_rz(z,aFN,'class',11,e,s,gg)
var tGN=_mz(z,'view',['bind:tap',12,'class',1,'data-type',2],[],e,s,gg)
var eHN=_v()
_(tGN,eHN)
if(_oz(z,15,e,s,gg)){eHN.wxVkey=1
var oJN=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(eHN,oJN)
}
var xKN=_n('text')
_rz(z,xKN,'class',18,e,s,gg)
var oLN=_oz(z,19,e,s,gg)
_(xKN,oLN)
_(tGN,xKN)
var bIN=_v()
_(tGN,bIN)
if(_oz(z,20,e,s,gg)){bIN.wxVkey=1
var fMN=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(bIN,fMN)
}
eHN.wxXCkey=1
eHN.wxXCkey=3
bIN.wxXCkey=1
bIN.wxXCkey=3
_(aFN,tGN)
var cNN=_mz(z,'view',['bind:tap',23,'class',1,'data-type',2],[],e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,26,e,s,gg)){hON.wxVkey=1
var oRN=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(hON,oRN)
}
var lSN=_n('text')
_rz(z,lSN,'class',29,e,s,gg)
var aTN=_oz(z,30,e,s,gg)
_(lSN,aTN)
_(cNN,lSN)
var oPN=_v()
_(cNN,oPN)
if(_oz(z,31,e,s,gg)){oPN.wxVkey=1
var tUN=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(oPN,tUN)
}
var cQN=_v()
_(cNN,cQN)
if(_oz(z,34,e,s,gg)){cQN.wxVkey=1
var eVN=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(cQN,eVN)
}
hON.wxXCkey=1
hON.wxXCkey=3
oPN.wxXCkey=1
oPN.wxXCkey=3
cQN.wxXCkey=1
cQN.wxXCkey=3
_(aFN,cNN)
var bWN=_mz(z,'view',['bind:tap',37,'class',1,'data-type',2],[],e,s,gg)
var oXN=_v()
_(bWN,oXN)
if(_oz(z,40,e,s,gg)){oXN.wxVkey=1
var oZN=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(oXN,oZN)
}
var f1N=_n('text')
_rz(z,f1N,'class',43,e,s,gg)
var c2N=_oz(z,44,e,s,gg)
_(f1N,c2N)
_(bWN,f1N)
var xYN=_v()
_(bWN,xYN)
if(_oz(z,45,e,s,gg)){xYN.wxVkey=1
var h3N=_mz(z,'image',['class',46,'src',1],[],e,s,gg)
_(xYN,h3N)
}
oXN.wxXCkey=1
oXN.wxXCkey=3
xYN.wxXCkey=1
xYN.wxXCkey=3
_(aFN,bWN)
_(oDN,aFN)
}
var o4N=_mz(z,'tab-train',['businessType',48,'id',1],[],e,s,gg)
_(cCN,o4N)
var c5N=_mz(z,'tab-flight',['businessType',50,'id',1],[],e,s,gg)
_(cCN,c5N)
var o6N=_mz(z,'tab-bus',['businessType',52,'id',1],[],e,s,gg)
_(cCN,o6N)
var lEN=_v()
_(cCN,lEN)
if(_oz(z,54,e,s,gg)){lEN.wxVkey=1
var l7N=_n('view')
_rz(z,l7N,'class',55,e,s,gg)
var a8N=_mz(z,'image',['mode',56,'src',1,'style',2],[],e,s,gg)
_(l7N,a8N)
_(lEN,l7N)
}
var t9N=_mz(z,'activity-area',['salesSpecialAreaList',59,'toolBoxList',1],[],e,s,gg)
_(cCN,t9N)
oDN.wxXCkey=1
oDN.wxXCkey=3
lEN.wxXCkey=1
lEN.wxXCkey=3
_(hAN,cCN)
_(o6M,hAN)
var e0N=_n('switch-tab')
_rz(z,e0N,'bottomIcons',61,e,s,gg)
_(o6M,e0N)
_(r,o6M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/index.wxml'] = [$gwx86_XC_15, './traffic-home/pages/index/index.wxml'];else __wxAppCode__['traffic-home/pages/index/index.wxml'] = $gwx86_XC_15( './traffic-home/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['traffic-home/pages/index/index.wxss'] = setCssToHead([".",[1],"page{background-color:#f5f5f7;display:block;height:100%;position:relative}\n.",[1],"header-nav{align-items:center;background-image:linear-gradient(180deg,rgba(0,0,0,.12),transparent);display:flex;height:",[0,44],";left:",[0,0],";padding-left:",[0,30],";padding-top:",[0,65],";position:fixed;top:",[0,0],";width:100%;z-index:1}\n.",[1],"header-nav.",[1],"iphonex{padding-top:",[0,105],";top:",[0,0],"}\n.",[1],"header-nav .",[1],"header-icon{background-image:url(\x22https://p0.meituan.net/travelcube/735a7eb0e20623e4ad41c9c61e0b4efd456.png\x22);background-repeat:no-repeat;background-size:cover;height:",[0,44],";width:",[0,44],"}\n.",[1],"header-nav .",[1],"header-text{color:#fff;font-size:",[0,34],"}\n.",[1],"home-scroll{height:100%;position:relative}\n.",[1],"home{display:flex;flex-direction:column;padding-bottom:",[0,160],";position:relative;top:",[0,300],";width:100%}\n.",[1],"home.",[1],"iphonex{padding-bottom:",[0,200],";top:",[0,345],"}\n.",[1],"bussiness-default{display:block;position:relative}\n.",[1],"business-tab,.",[1],"bussiness-default{margin-left:",[0,18],";margin-right:",[0,18],"}\n.",[1],"business-tab{background-color:hsla(0,0%,100%,.84);border-radius:",[0,26]," ",[0,26]," 0 0;display:flex;height:",[0,105],"}\n.",[1],"tab-default{color:rgba(0,0,0,.84);flex:1;font-family:PingFang SC;font-size:",[0,30],";font-weight:700;line-height:",[0,105],";position:relative;text-align:center}\n.",[1],"tab-default .",[1],"tab-title{position:relative;z-index:1}\n.",[1],"tab-select{background-color:#fff;border-radius:",[0,26]," ",[0,26]," 0 0;font-size:",[0,36],";font-weight:700}\n.",[1],"icon-select{bottom:",[0,30],";height:",[0,12],";left:",[0,84],";position:absolute;width:",[0,72],"}\n.",[1],"flight-left{right:",[0,-1],"}\n.",[1],"flight-left,.",[1],"flight-right{bottom:",[0,-1],";height:",[0,26],";position:absolute;width:",[0,26],"}\n.",[1],"flight-right{left:",[0,-1],"}\n.",[1],"train-left{left:",[0,-1],"}\n.",[1],"bus-right,.",[1],"train-left{bottom:",[0,-1],";height:",[0,26],";position:absolute;width:",[0,26],"}\n.",[1],"bus-right{right:",[0,-1],"}\n",],undefined,{path:"./traffic-home/pages/index/index.wxss"});
}